import { Elysia } from 'elysia'
import { RouteModel } from './model'

export const route = new Elysia()
  .get('/route/ambient_dose', ({ query }) => { throw new Error('Not implemented') }, {
    query: RouteModel.appApiIcaroEndpointsICAROAmbientDoseQuery,
    response: { 200: RouteModel.appApiIcaroEndpointsICAROAmbientDoseResponse200 },
    detail: {
      tags: ['routedose'],
      summary: 'Calculate the ambient equivalent dose along a great circle flight route.\n',
      description:
        'The ambient dose equivalent, H*(10), is an operational quantity that simulates the  human body by measuring the dose equivalent at a depth of 10 mm within a tissue  equivalent sphere of 300 mm diameter. It is a measurable quantity that is  used to calibrate area monitors (radiation detectors) for mixed radiation fields.  <br> <br> Use this endpoint if you are comparing model predictions to measurements. <br> <br> This API can run in two modes: <br> <br> Either specify <br> <b>altitude</b>, <b>duration</b><br> for constant altitude calculations; <br> <br> Or specify <br> <b>initial_altitude</b>, <b>cruising_altitudes</b>, <b>climb_times</b>, <b>cruising_times</b>, <b>descent_time</b>, <b>final_altitude</b><br> to calculate dose accounting for a step climb. <br> <br> Note: the airport codes or coordinates (depending on which was specified), and the date in DD/MM/YYYY format, are echoed in the json response as strings.\n',
      operationId: 'app.api_icaro.endpoints.ICARO.ambient_dose',
    },
  })
  .get('/route/effective_dose', ({ query }) => { throw new Error('Not implemented') }, {
    query: RouteModel.appApiIcaroEndpointsICAROEffectiveDoseQuery,
    response: { 200: RouteModel.appApiIcaroEndpointsICAROEffectiveDoseResponse200 },
    detail: {
      tags: ['routedose'],
      summary: 'Calculate the total effective dose along a great circle flight route.\n',
      description:
        'Effective Dose is a radiation protection quantity defined by the International Commission on\n Radiological Protection (ICRP) and represents the stochastic health\n risk to the human body at low levels of radiation.\nIt accounts for the different sensitivities of organs to ionising radiation, as well as the different effectiveness of various types of radiation. <br> <br> Use this endpoint if you need to estimate radiation exposures of personnel. <br> <br> This API can run in two modes: <br> <br> Either specify <br> <b>altitude</b>, <b>duration</b><br> for constant altitude calculations; <br> <br> Or specify <br> <b>initial_altitude</b>, <b>cruising_altitudes</b>, <b>climb_times</b>, <b>cruising_times</b>, <b>descent_time</b>, <b>final_altitude</b><br> to calculate dose accounting for a step climb. <br> <br> Note: the airport codes or coordinates (depending on which was specified), and the date in DD/MM/YYYY format, are echoed in the json response as strings.\n',
      operationId: 'app.api_icaro.endpoints.ICARO.effective_dose',
    },
  })
