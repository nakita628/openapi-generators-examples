import { Elysia, t } from 'elysia'
import { UtilityLabelsSchema } from '../../components/schemas'
import { RegistersModel } from './model'

export const registers = new Elysia()
  .model({ UtilityLabels: UtilityLabelsSchema })
  .get('/registers/:source_register_language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegistersModel.getRegistersBySource_register_languageParams,
    headers: RegistersModel.getRegistersBySource_register_languageHeaders,
    response: { 200: 'UtilityLabels', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available registers in a  monolingual dataset',
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given monolingual language dataset.\n',
      operationId: 'getRegistersBySource_register_language',
    },
  })
  .get(
    '/registers/:source_register_language/:target_register_language',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RegistersModel.getRegistersBySource_register_languageByTarget_register_languageParams,
      headers:
        RegistersModel.getRegistersBySource_register_languageByTarget_register_languageHeaders,
      response: { 200: 'UtilityLabels', 400: t.Void(), 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Utility'],
        summary: 'Lists available registers in a bilingual dataset',
        description:
          'Returns a list of the available [registers](documentation/glossary?term=registers) for a given bilingual language dataset.\n',
        operationId: 'getRegistersBySource_register_languageByTarget_register_language',
      },
    },
  )
