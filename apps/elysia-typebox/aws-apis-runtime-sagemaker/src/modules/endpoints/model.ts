import { t, type UnwrapSchema } from 'elysia'

export const EndpointsModel = {
  InvokeEndpointParams: t.Object({
    EndpointName: t.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
  }),
  InvokeEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'content-type': t.Optional(t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
    accept: t.Optional(t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
    'x-amzn-sagemaker-custom-attributes': t.Optional(
      t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
    ),
    'x-amzn-sagemaker-target-model': t.Optional(
      t.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 1024 }),
    ),
    'x-amzn-sagemaker-target-variant': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
    ),
    'x-amzn-sagemaker-target-container-hostname': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
    ),
    'x-amzn-sagemaker-inference-id': t.Optional(
      t.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 64 }),
    ),
    'x-amzn-sagemaker-enable-explanations': t.Optional(
      t.String({ pattern: '.*', minLength: 1, maxLength: 64 }),
    ),
  }),
  InvokeEndpointBody: t.Object({
    Body: t.String({
      maxLength: 6291456,
      description:
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
    }),
  }),
  InvokeEndpointAsyncParams: t.Object({
    EndpointName: t.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 }),
  }),
  InvokeEndpointAsyncHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-sagemaker-content-type': t.Optional(
      t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
    ),
    'x-amzn-sagemaker-accept': t.Optional(t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 })),
    'x-amzn-sagemaker-custom-attributes': t.Optional(
      t.String({ pattern: '\\p{ASCII}*', maxLength: 1024 }),
    ),
    'x-amzn-sagemaker-inference-id': t.Optional(
      t.String({ pattern: '\\A\\S[\\p{Print}]*\\z', minLength: 1, maxLength: 64 }),
    ),
    'x-amzn-sagemaker-inputlocation': t.String({
      pattern: '^(https|s3)://([^/]+)/?(.*)$',
      minLength: 1,
      maxLength: 1024,
    }),
    'x-amzn-sagemaker-requestttlseconds': t.Optional(t.Integer({ minimum: 60, maximum: 21600 })),
    'x-amzn-sagemaker-invocationtimeoutseconds': t.Optional(
      t.Integer({ minimum: 1, maximum: 3600 }),
    ),
  }),
} as const

export type EndpointsModel = {
  [k in keyof typeof EndpointsModel]: UnwrapSchema<(typeof EndpointsModel)[k]>
}
