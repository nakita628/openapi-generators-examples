import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { DiagnosisRequestSchema, DiagnosisResponseSchema } from '../components'

export const diagnosisHandler = new Hono().post(
  '/diagnosis',
  describeRoute({
    description:
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
    summary: 'Diagnosis Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DiagnosisResponseSchema) } },
        description:
          'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
      },
    },
  }),
  validator('json', DiagnosisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
