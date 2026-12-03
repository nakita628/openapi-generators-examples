import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApproveAssociationRequestSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

export const scaAssociationsHandler = new Hono()
  .get(
    '/scaAssociations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: ScaEntityTypeSchema,
          entityId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaAssociations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'www-authenticate': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20000, {
              expected: 'a string of at most 20000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemoveAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaAssociations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'www-authenticate': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20000, {
              expected: 'a string of at most 20000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApproveAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
