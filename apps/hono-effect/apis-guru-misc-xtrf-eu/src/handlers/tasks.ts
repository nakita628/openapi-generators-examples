import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContactsDTOSchema,
  CustomFieldsDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  StringDTOSchema,
} from '../components'

export const tasksHandler = new Hono()
  .delete(
    '/tasks/:taskId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          removeFilesFromDisc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          removeExternalProjects: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          forceJobsRemoval: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/clientTaskPONumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ContactsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectDatesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/files/input',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FileDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(InstructionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/progress',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
