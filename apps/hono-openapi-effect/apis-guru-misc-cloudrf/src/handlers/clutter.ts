import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { FeatureSchema } from '../components'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  describeRoute({
    description:
      'Upload GeoJSON lineString and polygon features to your account. The height property is in metres and the material code / type / attenuation are.. 1\tTrees –\t0.25,2Trees +\t0.5,3\tTimber –\t1.0,4\tTimber +\t1.5,5\tBrick – \t1.5,6\tBrick +\t2.0,7\tConcrete –\t3.0,8\tConcrete +\t4.0,9\tMetal\t6.0',
    operationId: 'addClutter',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Upload clutter data as GeoJSON',
    tags: ['Manage'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        features: Schema.optionalKey(Schema.Array(FeatureSchema)),
        name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Clutter'))),
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('FeatureCollection'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
