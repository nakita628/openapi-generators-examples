import { Elysia } from 'elysia'
import { FactorsModel } from './model'

export const factors = new Elysia().post('/factors/residualization', ({ body }) => { throw new Error('Not implemented') }, {
  body: FactorsModel.postFactorsResidualizationBody,
  response: { 200: FactorsModel.postFactorsResidualizationResponse200 },
  detail: {
    tags: ['Factors'],
    summary: 'Residualization',
    description:
      'Compute the residuals of a factor against a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Factor Research, Factor Exposure Analysis: Exploring Residualization](https://insights.factorresearch.com/research-factor-exposure-analysis-exploring-residualization/)\n* [Catalina B. Garcia, Román Salmeron, Claudia Garcia & Jose Garcia (2019): Residualization: justification, properties and application, Journal of Applied Statistics](https://doi.org/10.1080/02664763.2019.1701638)\n',
    operationId: 'postFactorsResidualization',
  },
})
