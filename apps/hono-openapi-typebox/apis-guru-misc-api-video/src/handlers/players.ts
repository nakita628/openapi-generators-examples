import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  NotFoundSchema,
  PlayerSchema,
  PlayerCreationPayloadSchema,
  PlayerUpdatePayloadSchema,
  PlayersListResponseSchema,
  PlayersUploadLogoPayloadSchema,
} from '../components'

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

export const playersHandler = new Hono()
  .get(
    '/players',
    describeRoute({
      description:
        'Retrieve a list of all the players you created, as well as details about each one.\nTutorials that use the [player endpoint](https://api.video/blog/endpoints/player).',
      operationId: 'GET_players',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        backgroundBottom: 'rgba(94, 95, 89, 1)',
                        backgroundText: 'rgba(255, 255, 255, .95)',
                        backgroundTop: 'rgba(72, 4, 45, 1)',
                        createdAt: '2020-01-13T10:09:17+00:00',
                        enableApi: false,
                        enableControls: false,
                        forceAutoplay: false,
                        forceLoop: false,
                        hideTitle: false,
                        link: 'rgba(255, 0, 0, .95)',
                        linkActive: 'rgba(255, 0, 0, .75)',
                        linkHover: 'rgba(255, 255, 255, .75)',
                        playerId: 'pl4fgtjy4tjyKDK545DRdfg',
                        shapeAspect: 'flat',
                        shapeBackgroundBottom: 'rgba(50, 50, 50, .8)',
                        shapeBackgroundTop: 'rgba(50, 50, 50, .7)',
                        shapeMargin: 10,
                        shapeRadius: 3,
                        text: 'rgba(255, 255, 255, .95)',
                        trackBackground: 'rgba(0, 0, 0, 0)',
                        trackPlayed: 'rgba(255, 255, 255, .95)',
                        trackUnplayed: 'rgba(255, 255, 255, .1)',
                        updatedAt: '2020-01-13T10:09:17+00:00',
                      },
                      {
                        backgroundBottom: 'rgba(94, 95, 89, 1)',
                        backgroundText: 'rgba(255, 255, 255, .95)',
                        backgroundTop: 'rgba(72, 4, 45, 1)',
                        createdAt: '2020-01-13T10:09:17+00:00',
                        enableApi: true,
                        enableControls: true,
                        forceAutoplay: true,
                        forceLoop: false,
                        hideTitle: false,
                        link: 'rgba(255, 0, 0, .95)',
                        linkActive: 'rgba(255, 0, 0, .75)',
                        linkHover: 'rgba(255, 255, 255, .75)',
                        playerId: 'pl54fgtjy4tjyKDK45DRdfg',
                        shapeAspect: 'flat',
                        shapeBackgroundBottom: 'rgba(50, 50, 50, .8)',
                        shapeBackgroundTop: 'rgba(50, 50, 50, .7)',
                        shapeMargin: 10,
                        shapeRadius: 3,
                        text: 'rgba(255, 255, 255, .95)',
                        trackBackground: 'rgba(0, 0, 0, 0)',
                        trackPlayed: 'rgba(255, 255, 255, .95)',
                        trackUnplayed: 'rgba(255, 255, 255, .1)',
                        updatedAt: '2020-01-13T10:09:17+00:00',
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 4,
                      itemsTotal: 4,
                      links: [
                        { rel: 'self', uri: 'https://ws.api.video/players?currentPage=1' },
                        { rel: 'first', uri: 'https://ws.api.video/players?currentPage=1' },
                        { rel: 'last', uri: 'https://ws.api.video/players?currentPage=1' },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PlayersListResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'page',
                    problems: [
                      {
                        name: 'page',
                        range: { min: 1 },
                        title: 'This parameter is out of the allowed range of values.',
                      },
                      {
                        name: 'pageSize',
                        range: { max: 100, min: 10 },
                        title: 'This parameter is out of the allowed range of values.',
                      },
                    ],
                    range: { min: 1 },
                    status: 400,
                    title: 'This parameter is out of the allowed range of values.',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(BadRequestSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List all players',
      tags: ['Players'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortBy: Type.Optional(Type.Union([Type.Literal('createdAt'), Type.Literal('updatedAt')])),
          sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players',
    describeRoute({
      description: 'Create a player for your video, and customise it.',
      operationId: 'POST_players',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    backgroundBottom: 'rgba(94, 95, 89, 1)',
                    backgroundText: 'rgba(255, 255, 255, .95)',
                    backgroundTop: 'rgba(72, 4, 45, 1)',
                    createdAt: '2020-01-13T10:09:17+00:00',
                    enableApi: false,
                    enableControls: false,
                    forceAutoplay: false,
                    forceLoop: false,
                    hideTitle: false,
                    link: 'rgba(255, 0, 0, .95)',
                    linkActive: 'rgba(255, 0, 0, .75)',
                    linkHover: 'rgba(255, 255, 255, .75)',
                    playerId: 'pl45d5vFFGrfdsdsd156dGhh',
                    shapeAspect: 'flat',
                    shapeBackgroundBottom: 'rgba(50, 50, 50, .8)',
                    shapeBackgroundTop: 'rgba(50, 50, 50, .7)',
                    shapeRadius: 3,
                    text: 'rgba(255, 255, 255, .95)',
                    trackBackground: 'rgba(0, 0, 0, 0)',
                    trackPlayed: 'rgba(255, 255, 255, .95)',
                    trackUnplayed: 'rgba(255, 255, 255, .1)',
                    updatedAt: '2020-01-13T10:09:17+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PlayerSchema)),
            },
          },
          description: 'Created',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a player',
      tags: ['Players'],
    }),
    validator('json', toStandardSchemaV1(PlayerCreationPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/players/:playerId',
    describeRoute({
      description:
        'Use a player ID to retrieve details about the player and display it for viewers.',
      operationId: 'GET_players-playerId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    backgroundBottom: 'rgba(94, 95, 89, 1)',
                    backgroundText: 'rgba(255, 255, 255, .95)',
                    backgroundTop: 'rgba(72, 4, 45, 1)',
                    createdAt: '2020-01-13T10:09:17+00:00',
                    enableApi: false,
                    enableControls: false,
                    forceAutoplay: false,
                    forceLoop: false,
                    hideTitle: false,
                    link: 'rgba(255, 0, 0, .95)',
                    linkActive: 'rgba(255, 0, 0, .75)',
                    linkHover: 'rgba(255, 255, 255, .75)',
                    playerId: 'pl45d5vFFGrfdsdsd156dGhh',
                    shapeAspect: 'flat',
                    shapeBackgroundBottom: 'rgba(50, 50, 50, .8)',
                    shapeBackgroundTop: 'rgba(50, 50, 50, .7)',
                    shapeRadius: 3,
                    text: 'rgba(255, 255, 255, .95)',
                    trackBackground: 'rgba(0, 0, 0, 0)',
                    trackPlayed: 'rgba(255, 255, 255, .95)',
                    trackUnplayed: 'rgba(255, 255, 255, .1)',
                    updatedAt: '2020-01-13T11:12:14+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PlayerSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'playerId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show a player',
      tags: ['Players'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ playerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId',
    describeRoute({
      description:
        'Delete a player if you no longer need it. You can delete any player that you have the player ID for.',
      operationId: 'DELETE_players-playerId',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'playerId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a player',
      tags: ['Players'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ playerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/players/:playerId',
    describeRoute({
      description:
        'Use a player ID to update specific details for a player. NOTE: It may take up to 10 min before the new player configuration is available from our CDN.',
      operationId: 'PATCH_players-playerId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    backgroundBottom: 'rgba(94, 95, 89, 1)',
                    backgroundText: 'rgba(255, 255, 255, .95)',
                    backgroundTop: 'rgba(72, 4, 45, 1)',
                    createdAt: '2020-01-13T10:09:17+00:00',
                    enableApi: false,
                    enableControls: false,
                    forceAutoplay: false,
                    forceLoop: false,
                    hideTitle: false,
                    link: 'rgba(255, 0, 0, .95)',
                    linkActive: 'rgba(255, 0, 0, .75)',
                    linkHover: 'rgba(255, 255, 255, .75)',
                    playerId: 'pl45d5vFFGrfdsdsd156dGhh',
                    shapeAspect: 'flat',
                    shapeBackgroundBottom: 'rgba(50, 50, 50, .8)',
                    shapeBackgroundTop: 'rgba(50, 50, 50, .7)',
                    shapeRadius: 3,
                    text: 'rgba(255, 255, 255, .95)',
                    trackBackground: 'rgba(0, 0, 0, 0)',
                    trackPlayed: 'rgba(255, 255, 255, .95)',
                    trackUnplayed: 'rgba(255, 255, 255, .1)',
                    updatedAt: '2020-01-13T11:12:14+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PlayerSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'playerId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update a player',
      tags: ['Players'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ playerId: Type.String() }))),
    validator('json', toStandardSchemaV1(PlayerUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players/:playerId/logo',
    describeRoute({
      description:
        'The uploaded image maximum size should be 200x100 and its weight should be 200KB.  It will be scaled down to 30px height and converted to PNG to be displayed in the player.',
      operationId: 'POST_players-playerId-logo',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlayerSchema)) } },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'file',
                    status: 400,
                    title:
                      "Only ['jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] extensions are supported.",
                    type: 'https://docs.api.video/docs/fileextension',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(BadRequestSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'playerId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload a logo',
      tags: ['Players'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ playerId: Type.String() }))),
    validator('form', toStandardSchemaV1(PlayersUploadLogoPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId/logo',
    describeRoute({
      operationId: 'DELETE_players-playerId-logo',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'No Content',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'playerId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete logo',
      tags: ['Players'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ playerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
