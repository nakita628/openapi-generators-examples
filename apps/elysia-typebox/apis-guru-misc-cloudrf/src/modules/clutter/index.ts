import { Elysia, t } from 'elysia'
import { FeatureSchema } from '../../components/schemas'
import { ClutterModel } from './model'

export const clutter = new Elysia()
  .model({ Feature: FeatureSchema })
  .post('/clutter/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: ClutterModel.addClutterBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage'],
      summary: 'Upload clutter data as GeoJSON',
      description:
        'Upload GeoJSON lineString and polygon features to your account. The height property is in metres and the material code / type / attenuation are.. 1\tTrees –\t0.25,2Trees +\t0.5,3\tTimber –\t1.0,4\tTimber +\t1.5,5\tBrick – \t1.5,6\tBrick +\t2.0,7\tConcrete –\t3.0,8\tConcrete +\t4.0,9\tMetal\t6.0',
      operationId: 'addClutter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
