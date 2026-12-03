import { Elysia, t } from 'elysia'
import { ClassificationInclusionsModel } from './model'

export const classificationInclusions = new Elysia()
  .get('/classification_inclusions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClassificationInclusionsModel.getClassification_inclusionsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['ClassificationInclusion'],
      summary: 'Get ClassificationInclusion records',
      description:
        'Classification Inclusions connect classifications with entities like series, episodes, or campaigns, amongst others.\n\nIn order to retrieve a set of classification inclusions, at least one of the following filter parameters must\nbe provided. Failing to do so renders a `400 Bad Request` response.\n\n- `ids[]`\n- `classified_id` and `classified_type`\n- `classified_id` and `classification_type`\n- `classification_id` and `classified_type`\n',
      operationId: 'getClassification_inclusions',
      security: [{ api_key: [] }],
    },
  })
  .get('/classification_inclusions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassificationInclusionsModel.getClassification_inclusionsByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['ClassificationInclusion'],
      summary: 'Get a specific classification inclusion',
      operationId: 'getClassification_inclusionsById',
      security: [{ api_key: [] }],
    },
  })
