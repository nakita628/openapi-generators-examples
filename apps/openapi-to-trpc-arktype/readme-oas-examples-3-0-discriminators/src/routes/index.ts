import { initTRPC } from '@trpc/server'
import { discriminatorWithMappingRouter } from './discriminator-with-mapping'
import { discriminatorWithNoMappingRouter } from './discriminator-with-no-mapping'
import { embeddedDiscriminatorRouter } from './embedded-discriminator'
import { oneofAllofTopLevelDiscRouter } from './oneof-allof-top-level-disc'
import { nestedOneOfObjectWithNestedOneOfRouter } from './nested-one-of-object-with-nested-one-of'
import { mappingWithDuplicateSchemasRouter } from './mapping-with-duplicate-schemas'
import { mappingOfSchemaNamesRouter } from './mapping-of-schema-names'
import { improperDiscriminatorPlacementRouter } from './improper-discriminator-placement'
import { redoclyFlavoredDiscriminatorRouter } from './redocly-flavored-discriminator'
import { potentiallyUndefinedFormDataRouter } from './potentially-undefined-form-data'

const t = initTRPC.create()

export const appRouter = t.router({
  discriminatorWithMapping: discriminatorWithMappingRouter,
  discriminatorWithNoMapping: discriminatorWithNoMappingRouter,
  embeddedDiscriminator: embeddedDiscriminatorRouter,
  oneofAllofTopLevelDisc: oneofAllofTopLevelDiscRouter,
  nestedOneOfObjectWithNestedOneOf: nestedOneOfObjectWithNestedOneOfRouter,
  mappingWithDuplicateSchemas: mappingWithDuplicateSchemasRouter,
  mappingOfSchemaNames: mappingOfSchemaNamesRouter,
  improperDiscriminatorPlacement: improperDiscriminatorPlacementRouter,
  redoclyFlavoredDiscriminator: redoclyFlavoredDiscriminatorRouter,
  potentiallyUndefinedFormData: potentiallyUndefinedFormDataRouter,
})
