import { Elysia } from 'elysia'
import { ParmaModel } from './model'

export const parma = new Elysia()
  .get('/parma/ambient_dose', ({ query }) => { throw new Error('Not implemented') }, {
    query: ParmaModel.appApiParmaEndpointsPARMAAmbientDoseQuery,
    response: { 200: ParmaModel.appApiParmaEndpointsPARMAAmbientDoseResponse200 },
    detail: {
      tags: ['parma'],
      summary:
        'The ambient dose equivalent rate calculated for a single particle type, or accumulated over all particle types.\n',
      description:
        'The ambient dose equivalent, H*(10), is an operational quantity that simulates the  human body by measuring the dose equivalent at a depth of 10 mm within a tissue  equivalent sphere of 300 mm diameter. It is a measurable quantity that is  used to calibrate area monitors (radiation detectors) for mixed radiation fields. \nUse this endpoint if you are comparing model predictions to measurements.\n',
      operationId: 'app.api_parma.endpoints.PARMA.ambient_dose',
    },
  })
  .get('/parma/differential_intensity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ParmaModel.appApiParmaEndpointsPARMADifferentialIntensityQuery,
    response: { 200: ParmaModel.appApiParmaEndpointsPARMADifferentialIntensityResponse200 },
    detail: {
      tags: ['parma'],
      summary: 'The energy differential intensity of a particle at a given zenith angle.',
      description:
        'The differential intensity of a particle is a directional quantity that describes the number of particles per unit area, per unit solid angle, per unit energy, and per unit time. The API leverages the functionality of PARMA to calculate differential intensity distributions with energies in units of MeV and Intensity in units of /cm2/sr/MeV/s.\n',
      operationId: 'app.api_parma.endpoints.PARMA.differential_intensity',
    },
  })
  .get('/parma/effective_dose', ({ query }) => { throw new Error('Not implemented') }, {
    query: ParmaModel.appApiParmaEndpointsPARMAEffectiveDoseQuery,
    response: { 200: ParmaModel.appApiParmaEndpointsPARMAEffectiveDoseResponse200 },
    detail: {
      tags: ['parma'],
      summary:
        'The effective dose rate calculated for a single particle type, or accumulated over all particle types.\n',
      description:
        'Effective dose is a radiation protection quantity defined by the International Commission on Radiological Protection (ICRP) and represents the stochastic health risk to the human body at low levels of radiation. It accounts for the different sensitivities of organs to ionising radiation, as well as the different effectiveness of various types of radiation.\nUse this endpoint if you need to estimate radiation exposures of personnel.\n',
      operationId: 'app.api_parma.endpoints.PARMA.effective_dose',
    },
  })
