import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      created_at: '2022-08-15T18:34:08.398Z',
                      end_char: 0,
                      end_time: 2,
                      external_id: '150',
                      is_processing: true,
                      media_file_content_type: null,
                      media_file_duration: null,
                      media_file_height: null,
                      media_file_preview_image_url: null,
                      media_file_url: null,
                      media_file_width: null,
                      name: 'Example Clip',
                      processing_started_at: '2022-08-15T18:34:08.391Z',
                      rank: null,
                      start_char: 0,
                      start_time: 1,
                      text: null,
                    },
                    id: '32caa472-6a12-4a77-974a-52d1175502ab',
                    relationships: {
                      media: {
                        data: { id: 'dde75ca2-77ad-4dfa-b4f0-61ccff99a296', type: 'medias' },
                      },
                    },
                    type: 'clips',
                  },
                ],
                links: {
                  current: 'http://api.contentgroove.com/api/v1/clips?page[number]=1',
                  self: 'http://api.contentgroove.com/api/v1/clips',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'list clips',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.Object({})),
          page: Type.Optional(Type.Object({})),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('-created_at'),
              Type.Literal('original_created_at'),
              Type.Literal('-original_created_at'),
              Type.Literal('name'),
              Type.Literal('-name'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clips',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created_at: '2022-08-15T18:34:09.431Z',
                    end_char: 0,
                    end_time: 2,
                    external_id: null,
                    is_processing: null,
                    media_file_content_type: null,
                    media_file_duration: null,
                    media_file_height: null,
                    media_file_preview_image_url: null,
                    media_file_url: null,
                    media_file_width: null,
                    name: 'Example New Clip',
                    processing_started_at: '2022-08-17T21:08:29.615Z',
                    rank: null,
                    start_char: 0,
                    start_time: 1,
                    text: null,
                  },
                  id: 'a5d24ac9-86bc-46a9-b188-6dfff81c838c',
                  relationships: {
                    media: { data: { id: 'dde75ca2-77ad-4dfa-b4f0-61ccff99a296', type: 'medias' } },
                  },
                  type: 'clips',
                },
                links: { self: 'http://api.contentgroove.com/api/v1/clips' },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '402': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    code: 'exceeded_quota_count',
                    detail:
                      'You have exceeded the monthly quota for number of clips. Please visit the Settings / Quota Usage page to see your usage and manage your account.',
                    source: { pointer: '' },
                    status: '422',
                    title: 'Unprocessable Entity',
                  },
                ],
              },
            },
          },
          description: 'payment required',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'create clip',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Object({
            attributes: Type.Object({
              end_time: Type.Number({ examples: [12.3] }),
              media_id: Type.String({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
              name: Type.String({ examples: ['Example New Clip'] }),
              start_time: Type.Number({ examples: [10.1] }),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clips/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created_at: '2022-08-15T18:34:08.398Z',
                    end_char: 0,
                    end_time: 2,
                    external_id: '155',
                    is_processing: true,
                    media_file_content_type: null,
                    media_file_duration: null,
                    media_file_height: null,
                    media_file_preview_image_url: null,
                    media_file_url: null,
                    media_file_width: null,
                    name: 'Example Clip',
                    processing_started_at: '2022-08-15T18:34:08.391Z',
                    rank: null,
                    start_char: 0,
                    start_time: 1,
                    text: null,
                  },
                  id: '32caa472-6a12-4a77-974a-52d1175502ab',
                  relationships: {
                    media: { data: { id: 'dde75ca2-77ad-4dfa-b4f0-61ccff99a296', type: 'medias' } },
                  },
                  type: 'clips',
                },
                links: {
                  self: 'http://api.contentgroove.com/api/v1/clips/32caa472-6a12-4a77-974a-52d1175502ab',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ detail: null, source: null, status: '404', title: 'Not Found' }],
              },
            },
          },
          description: 'not found',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'show clip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clips/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created_at: '2022-08-15T18:34:08.398Z',
                    end_char: 0,
                    end_time: 2,
                    external_id: '158',
                    is_processing: true,
                    media_file_content_type: null,
                    media_file_duration: null,
                    media_file_height: null,
                    media_file_preview_image_url: null,
                    media_file_url: null,
                    media_file_width: null,
                    name: 'Example Clip',
                    processing_started_at: '2022-08-15T18:34:08.391Z',
                    rank: null,
                    start_char: 0,
                    start_time: 1,
                    text: null,
                  },
                  id: '32caa472-6a12-4a77-974a-52d1175502ab',
                  relationships: {
                    media: { data: { id: 'dde75ca2-77ad-4dfa-b4f0-61ccff99a296', type: 'medias' } },
                  },
                  type: 'clips',
                },
                links: {
                  self: 'http://api.contentgroove.com/api/v1/clips/32caa472-6a12-4a77-974a-52d1175502ab',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'update clip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Object({
            attributes: Type.Object({
              end_time: Type.Optional(Type.Number({ examples: [12.3] })),
              name: Type.Optional(Type.String({ examples: ['Example Clip'] })),
              start_time: Type.Optional(Type.Number({ examples: [10.1] })),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clips/:id',
    describeRoute({
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ detail: null, source: null, status: '404', title: 'Not Found' }],
              },
            },
          },
          description: 'not found',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'delete clip',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/direct_uploads',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    upload_id:
                      'eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaEpJaWszTVdWbFlXSTBNaTFqTWpsaUxUUm1NVFF0WVRBMVl5MWpOelprWkRnd1l6TTVZamNHT2daRlZBPT0iLCJleHAiOm51bGwsInB1ciI6ImJsb2JfaWQifX0=--0bc2a83b08eb0217bc7f0497302496329cf69ede',
                    upload_url:
                      '(example URL for documentation only) https://file-uploads.contentgroove.com/vmf93z4328ioirtd6f5yb2nwbnq4d0ps?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAZ44FA4RJICA5SPPQ%2F20220919%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20220919T165555Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host-content-type&X-Amz-Signature=df840423555070b29264382599459f1497ba2bd5e10e6a6dd41a29ebe239a8e0ecf',
                  },
                  id: '71eeab42-c29b-4f14-a05c-c76dd80c39b7',
                  type: 'direct_upload_blobs',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'prepare presigned upload url',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/medias',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      created_at: '2022-08-17T02:13:58.431Z',
                      description:
                        "Enos was the second chimpanzee launched into space by NASA. He was the first and only chimpanzee, and third hominid after cosmonauts Yuri Gagarin and Gherman Titov, to achieve Earth orbit. Enos's flight occurred on November 29, 1961. https://en.wikipedia.org/wiki/Enos_(chimpanzee)",
                      external_id: '468',
                      has_fetch_error: false,
                      is_processing: true,
                      name: 'Chimp Into Space',
                      original_created_at: '2022-08-17T02:13:58.431Z',
                      processing_started_at: '2022-08-17T02:13:58.425Z',
                      source_created_at: null,
                      source_file_content_type: null,
                      source_file_duration: null,
                      source_file_height: null,
                      source_file_preview_image_url: null,
                      source_file_width: null,
                      source_url: 'https://archive.org/download/SF143/SF143_512kb.mp4',
                    },
                    id: 'f98fae60-8086-41d5-8966-36698bf13de0',
                    relationships: { clips: { data: [] } },
                    type: 'medias',
                  },
                ],
                links: {
                  current: 'http://api.contentgroove.com/api/v1/medias?page[number]=1',
                  self: 'http://api.contentgroove.com/api/v1/medias',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'list medias',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.Object({})),
          page: Type.Optional(Type.Object({})),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('-created_at'),
              Type.Literal('original_created_at'),
              Type.Literal('-original_created_at'),
              Type.Literal('name'),
              Type.Literal('-name'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/medias',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created_at: '2022-08-15T18:34:13.256Z',
                    description: null,
                    external_id: null,
                    has_fetch_error: false,
                    is_processing: null,
                    name: '',
                    original_created_at: null,
                    processing_started_at: '2022-08-17T21:08:34.662Z',
                    source_created_at: null,
                    source_file_content_type: null,
                    source_file_duration: null,
                    source_file_height: null,
                    source_file_preview_image_url: null,
                    source_file_width: null,
                    source_url: 'https://archive.org/download/SF143/SF143_512kb.mp4',
                  },
                  id: '654599f2-d989-492b-ba66-19dc722e983c',
                  relationships: { clips: { data: [] }, transcription: { data: null } },
                  type: 'medias',
                },
                links: { self: 'http://api.contentgroove.com/api/v1/medias' },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '402': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    code: 'exceeded_quota_count',
                    detail:
                      'You have exceeded the monthly quota for number of medias. Please visit the Settings / Quota Usage page to see your usage and manage your account.',
                    source: { pointer: '' },
                    status: '422',
                    title: 'Unprocessable Entity',
                  },
                ],
              },
            },
          },
          description: 'payment required',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'create media',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Object({
            attributes: Type.Object({
              description: Type.Optional(Type.String({ examples: ['Video description'] })),
              name: Type.Optional(Type.String({ examples: ['Video name'] })),
              source_url: Type.Optional(
                Type.String({
                  examples: [
                    '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                  ],
                }),
              ),
              upload_id: Type.Optional(
                Type.String({
                  examples: [
                    '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                  ],
                }),
              ),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/medias/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created_at: '2022-08-17T02:13:58.431Z',
                    description:
                      "Enos was the second chimpanzee launched into space by NASA. He was the first and only chimpanzee, and third hominid after cosmonauts Yuri Gagarin and Gherman Titov, to achieve Earth orbit. Enos's flight occurred on November 29, 1961. https://en.wikipedia.org/wiki/Enos_(chimpanzee)",
                    external_id: '474',
                    has_fetch_error: false,
                    is_processing: true,
                    name: 'Chimp Into Space',
                    original_created_at: '2022-08-17T02:13:58.431Z',
                    processing_started_at: '2022-08-17T02:13:58.425Z',
                    source_created_at: null,
                    source_file_content_type: null,
                    source_file_duration: null,
                    source_file_height: null,
                    source_file_preview_image_url: null,
                    source_file_width: null,
                    source_url: 'https://archive.org/download/SF143/SF143_512kb.mp4',
                  },
                  id: 'f98fae60-8086-41d5-8966-36698bf13de0',
                  relationships: { clips: { data: [] }, transcription: { data: null } },
                  type: 'medias',
                },
                links: {
                  self: 'http://api.contentgroove.com/api/v1/medias/f98fae60-8086-41d5-8966-36698bf13de0',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ detail: null, source: null, status: '404', title: 'Not Found' }],
              },
            },
          },
          description: 'not found',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'show media',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/medias/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created_at: '2022-08-17T02:13:58.431Z',
                    description: 'testdescription',
                    external_id: '477',
                    has_fetch_error: false,
                    is_processing: true,
                    name: 'Chimp Into Space',
                    original_created_at: '2022-08-17T02:13:58.431Z',
                    processing_started_at: '2022-08-17T02:13:58.425Z',
                    source_created_at: null,
                    source_file_content_type: null,
                    source_file_duration: null,
                    source_file_height: null,
                    source_file_preview_image_url: null,
                    source_file_width: null,
                    source_url: 'https://archive.org/download/SF143/SF143_512kb.mp4',
                  },
                  id: 'f98fae60-8086-41d5-8966-36698bf13de0',
                  relationships: { clips: { data: [] }, transcription: { data: null } },
                  type: 'medias',
                },
                links: {
                  self: 'http://api.contentgroove.com/api/v1/medias/f98fae60-8086-41d5-8966-36698bf13de0',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'update media',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Object({
            attributes: Type.Object({
              description: Type.Optional(
                Type.String({
                  examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'],
                }),
              ),
              name: Type.Optional(
                Type.String({ examples: ['Why Electric Planes are Inevitably Coming'] }),
              ),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/medias/:id',
    describeRoute({
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ detail: null, source: null, status: '404', title: 'Not Found' }],
              },
            },
          },
          description: 'not found',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'delete media',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      active: true,
                      created_at: '2022-10-13T19:04:05.111Z',
                      subscribed_events: ['*'],
                      updated_at: '2022-10-13T19:04:05.111Z',
                      url: 'https://webhook.site/cd4ca31b-6d7d-414a-a3e5-a3a3ca42b25e',
                    },
                    id: 'd07aedb6-53fc-4141-b10c-083896e54ce2',
                    relationships: {
                      user: { data: { id: 'aea66137-8ee1-4bab-bf5a-5d8a5bb4a7f9', type: 'users' } },
                      webhook_events: { data: [] },
                    },
                    type: 'webhook_subscriptions',
                  },
                ],
                links: {
                  current:
                    'http://api.contentgroove.com/api/v1/webhook_subscriptions?page[number]=1',
                  self: 'http://api.contentgroove.com/api/v1/webhook_subscriptions',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'list webhook subscriptions',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.Object({})),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('-created_at'),
              Type.Literal('original_created_at'),
              Type.Literal('-original_created_at'),
              Type.Literal('name'),
              Type.Literal('-name'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhook_subscriptions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    active: true,
                    created_at: '2022-10-13T19:04:07.154Z',
                    subscribed_events: ['*'],
                    updated_at: '2022-10-13T19:04:07.154Z',
                    url: 'https://example.com/contentgroove_webhooks/12345',
                  },
                  id: 'd812aaec-55e8-47b8-a9b6-3905082a53fb',
                  relationships: {
                    user: { data: { id: 'e9adb7a5-6169-4041-8d23-d1fdb6294198', type: 'users' } },
                    webhook_events: { data: [] },
                  },
                  type: 'webhook_subscriptions',
                },
                links: { self: 'http://api.contentgroove.com/api/v1/webhook_subscriptions' },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'create webhook subscription',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Object({
            attributes: Type.Object({
              subscribed_events: Type.Optional(
                Type.Array(Type.Any(), { examples: [['media.processing_finished']] }),
              ),
              url: Type.String({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    active: true,
                    created_at: '2022-10-13T19:04:07.663Z',
                    subscribed_events: ['*'],
                    updated_at: '2022-10-13T19:04:07.663Z',
                    url: 'https://webhook.site/cd4ca31b-6d7d-414a-a3e5-a3a3ca42b25e',
                  },
                  id: '481f57a0-ecdf-42ec-9837-bc551eb6909b',
                  relationships: {
                    user: { data: { id: '639597af-9230-4205-a539-b5c7177b514c', type: 'users' } },
                    webhook_events: { data: [] },
                  },
                  type: 'webhook_subscriptions',
                },
                links: {
                  self: 'http://api.contentgroove.com/api/v1/webhook_subscriptions/481f57a0-ecdf-42ec-9837-bc551eb6909b',
                },
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ detail: null, source: null, status: '404', title: 'Not Found' }],
              },
            },
          },
          description: 'not found',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'show webhook subscription',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    describeRoute({
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ message: 'You need to sign in or sign up before continuing.' }],
              },
            },
          },
          description: 'not authorized',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ detail: null, source: null, status: '404', title: 'Not Found' }],
              },
            },
          },
          description: 'not found',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    detail:
                      'You have exceeded the maximum number of requests in the current window. Please try again later.',
                    status: '429',
                    title: 'Too Many Requests',
                  },
                ],
              },
            },
          },
          description: 'too many requests',
        },
      },
      security: [{ BearerHeader: [] }],
      summary: 'delete webhook subscription',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
