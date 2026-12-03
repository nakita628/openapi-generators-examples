import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleUpdateSchema,
  MemberJoiningRuleUpdatePartialSchema,
} from '../components'

export const memberJoiningRulesHandler = new Hono()
  .get(
    '/member-joining-rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          network_service: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/member-joining-rules',
    sValidator('json', Schema.toStandardSchemaV1(MemberJoiningRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member-joining-rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/member-joining-rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemberJoiningRuleUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/member-joining-rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/member-joining-rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemberJoiningRuleUpdatePartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
