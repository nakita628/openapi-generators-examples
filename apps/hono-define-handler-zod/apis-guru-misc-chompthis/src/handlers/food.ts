import { Hono } from 'hono'
import {
  getFoodBrandedBarcodePhpHandler,
  getFoodBrandedNamePhpHandler,
  getFoodBrandedSearchPhpHandler,
  getFoodIngredientSearchPhpHandler,
} from '../routes'

export const foodHandler = new Hono()
  .get(
    '/food/branded/barcode.php',
    getFoodBrandedBarcodePhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/branded/name.php',
    getFoodBrandedNamePhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/branded/search.php',
    getFoodBrandedSearchPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/food/ingredient/search.php',
    getFoodIngredientSearchPhpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
