import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cari7Handler = new Hono()
  .get(
    '/cari7/ambient_dose',
    describeRoute({
      description:
        'The ambient dose equivalent, H*(10), is an operational quantity that simulates the  human body by measuring the dose equivalent at a depth of 10 mm within a tissue  equivalent sphere of 300 mm diameter. It is a measurable quantity that is  used to calibrate area monitors (radiation detectors) for mixed radiation fields. \nUse this endpoint if you are comparing model predictions to measurements.\n',
      operationId: 'app.api_cari7.endpoints.CARI7.ambient_dose',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'dose rate?': type({ 'units?': 'string', 'value?': 'number' }) }),
              ),
            },
          },
          description: 'Successful dose calculation',
        },
      },
      summary:
        'The ambient dose equivalent rate calculated for a single particle type, or accumulated over all particle types.\n',
      tags: ['cari7'],
    }),
    validator(
      'query',
      type({
        altitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        day: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        utc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        particle: type.enumerated(
          'total',
          'neutron',
          'photon',
          'e-',
          'e+',
          'mu-',
          'mu+',
          'proton',
          'pi-',
          'pi+',
          'deuteron',
          'triton',
          'helion',
          'alpha',
          'Li',
          'Be',
          'B',
          'C',
          'N',
          'O',
          'F',
          'Ne',
          'Na',
          'Mg',
          'Al',
          'Si',
          'P',
          'S',
          'Cl',
          'Ar',
          'K',
          'Ca',
          'Sc',
          'Ti',
          'V',
          'Cr',
          'Mn',
          'Fe',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cari7/effective_dose',
    describeRoute({
      description:
        'Effective Dose is a radiation protection quantity defined by the International Commission on\n Radiological Protection (ICRP) and represents the stochastic health\n risk to the human body at low levels of radiation.\nIt accounts for the different sensitivities of organs to ionising radiation, as well as the different effectiveness of various types of radiation.\nUse this endpoint if you need to estimate radiation exposures of personnel.\n',
      operationId: 'app.api_cari7.endpoints.CARI7.effective_dose',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'dose rate?': type({ 'units?': 'string', 'value?': 'number' }) }),
              ),
            },
          },
          description: 'Successful dose calculation',
        },
      },
      summary:
        'The effective dose rate calculated for a single particle type, or accumulated over all particle types.\n',
      tags: ['cari7'],
    }),
    validator(
      'query',
      type({
        altitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        day: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        utc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        particle: type.enumerated(
          'total',
          'neutron',
          'photon',
          'e-',
          'e+',
          'mu-',
          'mu+',
          'proton',
          'pi-',
          'pi+',
          'deuteron',
          'triton',
          'helion',
          'alpha',
          'Li',
          'Be',
          'B',
          'C',
          'N',
          'O',
          'F',
          'Ne',
          'Na',
          'Mg',
          'Al',
          'Si',
          'P',
          'S',
          'Cl',
          'Ar',
          'K',
          'Ca',
          'Sc',
          'Ti',
          'V',
          'Cr',
          'Mn',
          'Fe',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
