import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pacerHandler = new Hono().get(
  '/pacer/importCaseByCourtUsingCaseNumber',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pacerUserId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 6, {
            expected: 'a string of at least 6 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 20, {
            expected: 'a string of at most 20 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['johndoe'] }),
        pacerClientCode: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['john'] }),
        caseNumber: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['2:15-mc-12345'] }),
        courtId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
