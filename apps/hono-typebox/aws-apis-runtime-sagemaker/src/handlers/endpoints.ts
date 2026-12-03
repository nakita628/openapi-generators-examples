import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    tbValidator(
      'param',
      Type.Object({
        EndpointName: Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
        accept: Type.Optional(Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
        'x-amzn-sagemaker-custom-attributes': Type.Optional(
          Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
        ),
        'x-amzn-sagemaker-target-model': Type.Optional(
          Type.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 1024 }),
        ),
        'x-amzn-sagemaker-target-variant': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
        ),
        'x-amzn-sagemaker-target-container-hostname': Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
        ),
        'x-amzn-sagemaker-inference-id': Type.Optional(
          Type.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 64 }),
        ),
        'x-amzn-sagemaker-enable-explanations': Type.Optional(
          Type.String({ pattern: '.*', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Body: Type.String({
          maxLength: 6291456,
          description:
            '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    tbValidator(
      'param',
      Type.Object({
        EndpointName: Type.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amzn-sagemaker-content-type': Type.Optional(
          Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
        ),
        'x-amzn-sagemaker-accept': Type.Optional(
          Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
        ),
        'x-amzn-sagemaker-custom-attributes': Type.Optional(
          Type.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
        ),
        'x-amzn-sagemaker-inference-id': Type.Optional(
          Type.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 64 }),
        ),
        'x-amzn-sagemaker-inputlocation': Type.String({
          pattern: '^(https|s3)://([^/]+)/?(.*)$',
          minLength: 1,
          maxLength: 1024,
        }),
        'x-amzn-sagemaker-requestttlseconds': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 60,
                () => 'must be >= 60',
              ),
              (value) => Number(value) <= 21600,
              () => 'must be <= 21600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'x-amzn-sagemaker-invocationtimeoutseconds': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 3600,
              () => 'must be <= 3600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
