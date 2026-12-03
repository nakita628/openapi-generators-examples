import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CommonLanguageCombinationDTOSchema,
  ContactsDTOSchema,
  CustomFieldsDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ProjectDatesDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  TaskCreateDTOSchema,
} from '../components'

export const projectsHandler = new Hono()
  .post('/projects', (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/files/:fileId/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ContactsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectDatesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/finance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/payables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PayableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/receivables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(InstructionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/languageCombinations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CommonLanguageCombinationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TaskCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
