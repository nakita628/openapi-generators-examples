import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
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
          'content-type': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\p{ASCII}*/u),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          accept: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\p{ASCII}*/u),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-custom-attributes': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\p{ASCII}*/u),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-target-model': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\A\S[\p{Print}]*\z/u),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-target-variant': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-target-container-hostname': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-inference-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\A\S[\p{Print}]*\z/u),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-enable-explanations': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 6291456, {
              expected: 'a string of at most 6291456 characters',
            }),
          ).annotate({
            description:
              '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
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
          'x-amzn-sagemaker-content-type': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\p{ASCII}*/u),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-accept': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\p{ASCII}*/u),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-custom-attributes': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\p{ASCII}*/u),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-inference-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\A\S[\p{Print}]*\z/u),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          'x-amzn-sagemaker-inputlocation': Schema.String.check(
            Schema.isPattern(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
          'x-amzn-sagemaker-requestttlseconds': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(60),
                Schema.isLessThanOrEqualTo(21600),
              ),
          ),
          'x-amzn-sagemaker-invocationtimeoutseconds': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(3600),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
