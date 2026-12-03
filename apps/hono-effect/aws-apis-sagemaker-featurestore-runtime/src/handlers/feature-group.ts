import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TargetStoreSchema, FeatureNameSchema, FeatureValueSchema } from '../components'

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RecordIdentifierValueAsString: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          EventTime: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          TargetStores: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(TargetStoreSchema).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
              ),
            ),
          ),
          DeletionMode: Schema.optionalKey(Schema.Literals(['SoftDelete', 'HardDelete'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RecordIdentifierValueAsString: Schema.String.check(
            Schema.isPattern(/.*/),
            Schema.makeFilter((input) => [...input].length <= 358400, {
              expected: 'a string of at most 358400 characters',
            }),
          ),
          FeatureName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(FeatureNameSchema).check(Schema.isMinLength(1))),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/FeatureGroup/:FeatureGroupName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FeatureGroupName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Record: Schema.Array(FeatureValueSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
            }),
          TargetStores: Schema.optionalKey(
            Schema.Array(TargetStoreSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(2))
              .annotate({
                description:
                  "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
