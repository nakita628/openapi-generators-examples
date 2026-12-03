import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    sValidator(
      'param',
      z.object({
        EndpointName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'content-type': z
          .string()
          .regex(/\p{ASCII}*/u)
          .max(1024)
          .exactOptional(),
        accept: z
          .string()
          .regex(/\p{ASCII}*/u)
          .max(1024)
          .exactOptional(),
        'x-amzn-sagemaker-custom-attributes': z
          .string()
          .regex(/\p{ASCII}*/u)
          .max(1024)
          .exactOptional(),
        'x-amzn-sagemaker-target-model': z
          .string()
          .regex(/\A\S[\p{Print}]*\z/u)
          .min(1)
          .max(1024)
          .exactOptional(),
        'x-amzn-sagemaker-target-variant': z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63)
          .exactOptional(),
        'x-amzn-sagemaker-target-container-hostname': z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63)
          .exactOptional(),
        'x-amzn-sagemaker-inference-id': z
          .string()
          .regex(/\A\S[\p{Print}]*\z/u)
          .min(1)
          .max(64)
          .exactOptional(),
        'x-amzn-sagemaker-enable-explanations': z
          .string()
          .regex(/.*/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Body: z
          .string()
          .max(6291456)
          .meta({
            description:
              '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    sValidator(
      'param',
      z.object({
        EndpointName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
          .max(63),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amzn-sagemaker-content-type': z
          .string()
          .regex(/\p{ASCII}*/u)
          .max(1024)
          .exactOptional(),
        'x-amzn-sagemaker-accept': z
          .string()
          .regex(/\p{ASCII}*/u)
          .max(1024)
          .exactOptional(),
        'x-amzn-sagemaker-custom-attributes': z
          .string()
          .regex(/\p{ASCII}*/u)
          .max(1024)
          .exactOptional(),
        'x-amzn-sagemaker-inference-id': z
          .string()
          .regex(/\A\S[\p{Print}]*\z/u)
          .min(1)
          .max(64)
          .exactOptional(),
        'x-amzn-sagemaker-inputlocation': z
          .string()
          .regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
          .min(1)
          .max(1024),
        'x-amzn-sagemaker-requestttlseconds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(60).max(21600),
          )
          .exactOptional(),
        'x-amzn-sagemaker-invocationtimeoutseconds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(3600),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
