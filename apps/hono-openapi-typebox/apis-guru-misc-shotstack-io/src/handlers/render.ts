import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EditSchema, QueuedResponseSchema, RenderResponseSchema } from '../components'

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

export const renderHandler = new Hono()
  .post(
    '/render',
    describeRoute({
      description: 'Queue and render the contents of a timeline as a video, image or audio file.',
      operationId: 'postRender',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                message: 'Created',
                response: {
                  id: '2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7',
                  message: 'Render Successfully Queued',
                },
                success: true,
              },
              schema: resolver(toStandardSchemaV1(QueuedResponseSchema)),
            },
          },
          description: 'The queued render details',
        },
      },
      security: [{ DeveloperKey: [] }],
      summary: 'Render Asset',
      tags: ['Edit'],
    }),
    validator('json', toStandardSchemaV1(EditSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/render/:id',
    describeRoute({
      description:
        'Get the rendering status, temporary asset url and details of a render by ID.\n\n**base URL:** https://api.shotstack.io/{version}',
      operationId: 'getRender',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                message: 'OK',
                response: {
                  created: '2020-10-30T09:42:29.446Z',
                  data: {
                    output: { format: 'mp4', resolution: 'sd' },
                    timeline: {
                      background: '#000000',
                      soundtrack: {
                        effect: 'fadeInFadeOut',
                        src: 'https://s3-ap-northeast-1.amazonaws.com/my-bucket/music.mp3',
                      },
                      tracks: [
                        {
                          clips: [
                            {
                              asset: { style: 'minimal', text: 'Hello World', type: 'title' },
                              effect: 'slideRight',
                              length: 4,
                              start: 0,
                              transition: { in: 'fade', out: 'fade' },
                            },
                            {
                              asset: {
                                src: 'https://s3-ap-northeast-1.amazonaws.com/my-bucket/my-image.jpg',
                                type: 'image',
                              },
                              effect: 'zoomIn',
                              filter: 'greyscale',
                              length: 4,
                              start: 3,
                            },
                          ],
                        },
                        {
                          clips: [
                            {
                              asset: {
                                src: 'https://s3-ap-northeast-1.amazonaws.com/my-bucket/my-clip-1.mp4',
                                trim: 10.5,
                                type: 'video',
                              },
                              length: 4.5,
                              start: 7,
                            },
                            {
                              asset: {
                                src: 'https://s3-ap-northeast-1.amazonaws.com/my-bucket/my-clip-2.mp4',
                                type: 'video',
                                volume: 0.5,
                              },
                              length: 5,
                              start: 11.5,
                              transition: { out: 'wipeLeft' },
                            },
                          ],
                        },
                      ],
                    },
                  },
                  id: '2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7',
                  owner: '5ca6hu7s9k',
                  status: 'rendering',
                  updated: '2020-10-30T09:42:39.168Z',
                  url: 'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
                },
                success: true,
              },
              schema: resolver(toStandardSchemaV1(RenderResponseSchema)),
            },
          },
          description: 'The render status details',
        },
      },
      security: [{ DeveloperKey: [] }],
      summary: 'Get Render Status',
      tags: ['Edit'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern:
              '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
