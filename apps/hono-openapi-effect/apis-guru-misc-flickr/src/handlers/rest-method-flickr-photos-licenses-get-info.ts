import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StatSchema } from '../components'

export const restMethodFlickrPhotosLicensesGetInfoHandler = new Hono().get(
  '/rest?method=flickr.photos.licenses.getInfo',
  describeRoute({
    description: 'Fetches a list of available photo licenses for Flickr',
    operationId: 'getLicenseByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  licenses: Schema.optionalKey(
                    Schema.Struct({
                      license: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            name: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                  stat: Schema.optionalKey(StatSchema),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
