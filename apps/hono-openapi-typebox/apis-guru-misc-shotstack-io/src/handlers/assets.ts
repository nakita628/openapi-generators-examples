import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssetRenderResponseSchema, AssetResponseSchema } from '../components'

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

export const assetsHandler = new Hono()
  .get(
    '/assets/render/:id',
    describeRoute({
      description:
        'A render may generate more than one file, such as a video, thumbnail and poster image. When the assets are created the only known id is the render id returned by the original [render request](#render-video), status  request or webhook. This endpoint lets you look up one or more assets by the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
      operationId: 'getAssetByRenderId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                response: {
                  data: [
                    {
                      attributes: {
                        created: '2021-05-06T03:33:48.600Z',
                        filename: '2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
                        id: 'a4482cbf-e321-42a2-ac8b-947d26886840',
                        owner: '5ca6hu7s9k',
                        region: 'au',
                        renderId: '2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7',
                        status: 'ready',
                        updated: '2021-05-06T03:33:49.521Z',
                        url: 'https://cdn.shotstack.io/au/v1/msgtwx8iw6/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
                      },
                      type: 'asset',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(AssetRenderResponseSchema)),
            },
          },
          description: 'Get one or more assets by render id',
        },
      },
      security: [{ DeveloperKey: [] }],
      summary: 'Get Asset by Render ID',
      tags: ['Serve'],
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
  .get(
    '/assets/:id',
    describeRoute({
      description:
        'The Serve API is used to interact with, and delete hosted assets including videos, images, audio files,  thumbnails and poster images. Use this endpoint to fetch an asset by asset id. Note that an asset id is unique for each asset and different from the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
      operationId: 'getAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                response: {
                  data: {
                    attributes: {
                      created: '2021-05-06T03:33:48.600Z',
                      filename: '2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
                      id: 'a4482cbf-e321-42a2-ac8b-947d26886840',
                      owner: '5ca6hu7s9k',
                      region: 'au',
                      renderId: '2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7',
                      status: 'ready',
                      updated: '2021-05-06T03:33:49.521Z',
                      url: 'https://cdn.shotstack.io/au/v1/msgtwx8iw6/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
                    },
                    type: 'asset',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AssetResponseSchema)),
            },
          },
          description: 'Get asset by asset id',
        },
      },
      security: [{ DeveloperKey: [] }],
      summary: 'Get Asset',
      tags: ['Serve'],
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
  .delete(
    '/assets/:id',
    describeRoute({
      description:
        'Delete an asset by its asset id. If a render creates multiple assets, such as thumbnail and poster images, each asset must be deleted individually by the asset id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
      operationId: 'deleteAsset',
      responses: {
        '204': { description: 'An empty response signifying the asset has been deleted' },
      },
      security: [{ DeveloperKey: [] }],
      summary: 'Delete Asset',
      tags: ['Serve'],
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
