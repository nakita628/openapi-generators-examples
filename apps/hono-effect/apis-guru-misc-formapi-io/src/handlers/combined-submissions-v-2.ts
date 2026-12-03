import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          delete_custom_files: Schema.optionalKey(Schema.Boolean),
          expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.String),
          source_pdfs: Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  type: Schema.Literals([
                    'submission',
                    'combined_submission',
                    'template',
                    'custom_file',
                  ]),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literal('url'),
                  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'url'].includes(key)),
                ),
              ),
            ]),
          ),
          test: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'delete_custom_files',
                'expires_in',
                'metadata',
                'password',
                'source_pdfs',
                'test',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          jsonSchemaExamples: [
            {
              delete_custom_files: true,
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              source_pdfs: [
                { id: 'sub_000000000000000001', type: 'submission' },
                { id: 'tpl_000000000000000001', type: 'template' },
                { id: 'sub_000000000000000002', type: 'submission' },
                { id: 'cfi_0000000000000000000000001', type: 'custom_file' },
                { id: 'com_000000000000000001', type: 'combined_submission' },
                { type: 'url', url: 'http://example.com/test-pdf.pdf' },
              ],
            },
          ],
        }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
