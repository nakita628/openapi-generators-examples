import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    sValidator(
      'param',
      type({
        EndpointName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'content-type?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'accept?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-custom-attributes?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-target-model?': type('string')
          .and(/\A\S[\p{Print}]*\z/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-target-variant?': type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'x-amzn-sagemaker-target-container-hostname?': type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'x-amzn-sagemaker-inference-id?': type('string')
          .and(/\A\S[\p{Print}]*\z/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'x-amzn-sagemaker-enable-explanations?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        Body: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'),
          )
          .describe(
            '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    sValidator(
      'param',
      type({
        EndpointName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amzn-sagemaker-content-type?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-accept?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-custom-attributes?': type('string')
          .and(/\p{ASCII}*/u)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-inference-id?': type('string')
          .and(/\A\S[\p{Print}]*\z/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'x-amzn-sagemaker-inputlocation': type('string')
          .and(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'x-amzn-sagemaker-requestttlseconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 60 & number.integer <= 21600'),
        'x-amzn-sagemaker-invocationtimeoutseconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 3600'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
