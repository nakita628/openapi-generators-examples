import { Elysia } from 'elysia'
import { discriminatorWithMapping } from './modules/discriminatorWithMapping'
import { discriminatorWithNoMapping } from './modules/discriminatorWithNoMapping'
import { embeddedDiscriminator } from './modules/embeddedDiscriminator'
import { oneofAllofTopLevelDisc } from './modules/oneofAllofTopLevelDisc'
import { nestedOneOfObjectWithNestedOneOf } from './modules/nestedOneOfObjectWithNestedOneOf'
import { mappingWithDuplicateSchemas } from './modules/mappingWithDuplicateSchemas'
import { mappingOfSchemaNames } from './modules/mappingOfSchemaNames'
import { improperDiscriminatorPlacement } from './modules/improperDiscriminatorPlacement'
import { redoclyFlavoredDiscriminator } from './modules/redoclyFlavoredDiscriminator'
import { potentiallyUndefinedFormdata } from './modules/potentiallyUndefinedFormdata'

export const app = new Elysia()
  .use(discriminatorWithMapping)
  .use(discriminatorWithNoMapping)
  .use(embeddedDiscriminator)
  .use(oneofAllofTopLevelDisc)
  .use(nestedOneOfObjectWithNestedOneOf)
  .use(mappingWithDuplicateSchemas)
  .use(mappingOfSchemaNames)
  .use(improperDiscriminatorPlacement)
  .use(redoclyFlavoredDiscriminator)
  .use(potentiallyUndefinedFormdata)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
