import { Hono } from 'hono'
import {
  postRoutesV0CalculatorsCalculatorNameCalculateRouteHandler,
  postRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixHandler,
  postRoutesV0CalculatorsHandler,
  getRoutesV0CalculatorsCalculatorNameHandler,
  deleteRoutesV0CalculatorsCalculatorNameHandler,
  patchRoutesV0CalculatorsCalculatorNameHandler,
  postRoutesV0ListCalculatorsHandler,
} from '../routes'

export const routesHandler = new Hono()
  .post(
    '/routes/v0/calculators/:CalculatorName/calculate/route',
    postRoutesV0CalculatorsCalculatorNameCalculateRouteHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routes/v0/calculators/:CalculatorName/calculate/route-matrix',
    postRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/routes/v0/calculators',
    postRoutesV0CalculatorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/routes/v0/calculators/:CalculatorName',
    getRoutesV0CalculatorsCalculatorNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/routes/v0/calculators/:CalculatorName',
    deleteRoutesV0CalculatorsCalculatorNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/routes/v0/calculators/:CalculatorName',
    patchRoutesV0CalculatorsCalculatorNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/routes/v0/list-calculators',
    postRoutesV0ListCalculatorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
