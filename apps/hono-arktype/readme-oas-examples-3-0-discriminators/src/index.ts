import { Hono } from 'hono'
import {
  discriminatorWithMappingHandler,
  discriminatorWithNoMappingHandler,
  embeddedDiscriminatorHandler,
  improperDiscriminatorPlacementHandler,
  mappingOfSchemaNamesHandler,
  mappingWithDuplicateSchemasHandler,
  nestedOneOfObjectWithNestedOneOfHandler,
  oneofAllofTopLevelDiscHandler,
  potentiallyUndefinedFormDataHandler,
  redoclyFlavoredDiscriminatorHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', discriminatorWithMappingHandler)
  .route('/', discriminatorWithNoMappingHandler)
  .route('/', embeddedDiscriminatorHandler)
  .route('/', improperDiscriminatorPlacementHandler)
  .route('/', mappingOfSchemaNamesHandler)
  .route('/', mappingWithDuplicateSchemasHandler)
  .route('/', nestedOneOfObjectWithNestedOneOfHandler)
  .route('/', oneofAllofTopLevelDiscHandler)
  .route('/', potentiallyUndefinedFormDataHandler)
  .route('/', redoclyFlavoredDiscriminatorHandler)

export default app
