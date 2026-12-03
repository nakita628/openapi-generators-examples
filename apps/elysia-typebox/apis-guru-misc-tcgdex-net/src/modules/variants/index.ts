import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { VariantsModel } from './model'

export const variants = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/variants', () => { throw new Error('Not implemented') }, {
    response: { 200: VariantsModel.getVariantsResponse200 },
    detail: { tags: ['filters'], operationId: 'getVariants' },
  })
  .get('/variants/:variant', ({ params }) => { throw new Error('Not implemented') }, {
    params: VariantsModel.getVariantsByVariantParams,
    response: { 200: VariantsModel.getVariantsByVariantResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getVariantsByVariant' },
  })
