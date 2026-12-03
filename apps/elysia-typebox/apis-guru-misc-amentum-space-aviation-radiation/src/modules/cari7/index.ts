import { Elysia } from 'elysia'
import { Cari7Model } from './model'

export const cari7 = new Elysia()
  .get('/cari7/ambient_dose', ({ query }) => { throw new Error('Not implemented') }, {
    query: Cari7Model.appApiCari7EndpointsCARI7AmbientDoseQuery,
    response: { 200: Cari7Model.appApiCari7EndpointsCARI7AmbientDoseResponse200 },
    detail: {
      tags: ['cari7'],
      summary:
        'The ambient dose equivalent rate calculated for a single particle type, or accumulated over all particle types.\n',
      description:
        'The ambient dose equivalent, H*(10), is an operational quantity that simulates the  human body by measuring the dose equivalent at a depth of 10 mm within a tissue  equivalent sphere of 300 mm diameter. It is a measurable quantity that is  used to calibrate area monitors (radiation detectors) for mixed radiation fields. \nUse this endpoint if you are comparing model predictions to measurements.\n',
      operationId: 'app.api_cari7.endpoints.CARI7.ambient_dose',
    },
  })
  .get('/cari7/effective_dose', ({ query }) => { throw new Error('Not implemented') }, {
    query: Cari7Model.appApiCari7EndpointsCARI7EffectiveDoseQuery,
    response: { 200: Cari7Model.appApiCari7EndpointsCARI7EffectiveDoseResponse200 },
    detail: {
      tags: ['cari7'],
      summary:
        'The effective dose rate calculated for a single particle type, or accumulated over all particle types.\n',
      description:
        'Effective Dose is a radiation protection quantity defined by the International Commission on\n Radiological Protection (ICRP) and represents the stochastic health\n risk to the human body at low levels of radiation.\nIt accounts for the different sensitivities of organs to ionising radiation, as well as the different effectiveness of various types of radiation.\nUse this endpoint if you need to estimate radiation exposures of personnel.\n',
      operationId: 'app.api_cari7.endpoints.CARI7.effective_dose',
    },
  })
