import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      features: z.array(FeatureSchema).exactOptional(),
      name: z.string().default('Clutter').exactOptional(),
      type: z.string().default('FeatureCollection').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
