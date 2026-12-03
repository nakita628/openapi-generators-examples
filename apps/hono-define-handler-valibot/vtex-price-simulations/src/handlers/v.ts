import { Hono } from 'hono'
import {
  postVCustomPricesRulesHandler,
  getVCustomPricesRulesPriceAssociationIdHandler,
  putVCustomPricesRulesPriceAssociationIdHandler,
  deleteVCustomPricesRulesPriceAssociationIdHandler,
  getVCustomPricesSessionSchemaHandler,
  postVCustomPricesSessionSchemaHandler,
} from '../routes'

export const vHandler = new Hono()
  .post(
    '/_v/custom-prices/rules',
    postVCustomPricesRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_v/custom-prices/rules/:priceAssociationId',
    getVCustomPricesRulesPriceAssociationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_v/custom-prices/rules/:priceAssociationId',
    putVCustomPricesRulesPriceAssociationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_v/custom-prices/rules/:priceAssociationId',
    deleteVCustomPricesRulesPriceAssociationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_v/custom-prices/session/schema',
    getVCustomPricesSessionSchemaHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_v/custom-prices/session/schema',
    postVCustomPricesSessionSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
