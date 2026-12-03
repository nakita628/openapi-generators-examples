import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { EnergyTypesModel } from './model'

export const energyTypes = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/energy-types', () => { throw new Error('Not implemented') }, {
    response: { 200: EnergyTypesModel.getEnergyTypesResponse200 },
    detail: { tags: ['filters'], operationId: 'getEnergyTypes' },
  })
  .get('/energy-types/:energy-type', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnergyTypesModel.getEnergyTypesByEnergyTypeParams,
    response: { 200: EnergyTypesModel.getEnergyTypesByEnergyTypeResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getEnergyTypesByEnergyType' },
  })
