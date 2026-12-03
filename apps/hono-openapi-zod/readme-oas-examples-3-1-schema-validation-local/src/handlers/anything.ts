import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const anythingHandler = new Hono()
  .get(
    '/anything/numbers',
    describeRoute({
      summary: 'Number validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      z.object({
        'id-required': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(10).max(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-optional': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(10).max(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] })
          .exactOptional(),
        'id-exclusive-required': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v4': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v5': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v6': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v7': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v2019': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v2020': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-optional': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().gt(10).lt(20).multipleOf(2),
          )
          .default(12)
          .meta({ examples: [14] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/strings',
    describeRoute({
      summary: 'String validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      z.object({
        'name-length-required': z
          .string()
          .min(10)
          .max(20)
          .default('this is a default')
          .meta({ examples: ['this is an example'] }),
        'name-length-optional': z
          .string()
          .min(10)
          .max(20)
          .default('this is a default')
          .meta({ examples: ['this is an example'] })
          .exactOptional(),
        'name-pattern-required': z
          .string()
          .regex(/a\w+b/)
          .default('aDEFAULTb')
          .meta({ examples: ['aEXAMPLEb'] }),
        'name-pattern-optional': z
          .string()
          .regex(/a\w+b/)
          .default('aDEFAULTb')
          .meta({ examples: ['aEXAMPLEb'] })
          .exactOptional(),
        'complex-pattern-required': z
          .string()
          .regex(
            /^(?:\{[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7}\}|[0-9a-fA-F]{4}(?:-?[0-9a-fA-F]{4}){7})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/jsonschema-formats',
    describeRoute({
      summary: 'Formats defined by JSON Schema',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      z.object({
        'date-time': z.iso
          .datetime({ offset: true })
          .default('1985-04-12T23:20:50.52Z')
          .meta({ examples: ['1996-12-19T16:39:57-08:00'] }),
        date: z.iso
          .date()
          .default('1985-04-12')
          .meta({ examples: ['1996-12-19'] })
          .exactOptional(),
        time: z
          .string()
          .regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          )
          .default('23:20:50.52')
          .meta({ examples: ['16:39:57-08:00'] })
          .exactOptional(),
        duration: z.iso
          .duration()
          .default('TBD')
          .meta({ examples: ['TBD'] })
          .exactOptional(),
        email: z
          .email()
          .default('default@readme.io')
          .meta({ examples: ['example@readme.io'] })
          .exactOptional(),
        'idn-email': z
          .string()
          .default('用户@例子.广告')
          .meta({ examples: ['अजय@डाटा.भारत'] })
          .exactOptional(),
        hostname: z
          .hostname()
          .default('readme.io')
          .meta({ examples: ['readme.com'] })
          .exactOptional(),
        'idn-hostname': z
          .string()
          .default('Bücher.example')
          .meta({ examples: ['Bücher.example'] })
          .exactOptional(),
        ipv4: z
          .ipv4()
          .default('127.0.0.1')
          .meta({ examples: ['127.0.0.1'] })
          .exactOptional(),
        ipv6: z
          .ipv6()
          .default('0:0:0:0:0:0:0:1')
          .meta({ examples: ['0:0:0:0:0:0:0:1'] })
          .exactOptional(),
        uri: z
          .url()
          .default('http://www.ietf.org/rfc/rfc2396.txt')
          .meta({ examples: ['mailto:John.Doe@example.com'] })
          .exactOptional(),
        'uri-reference': z
          .string()
          .default('/default')
          .meta({ examples: ['/example'] })
          .exactOptional(),
        iri: z
          .string()
          .default('https://en.wiktionary.org/wiki/Ῥόδος')
          .meta({ examples: ['https://en.wiktionary.org/wiki/ῥόδον'] })
          .exactOptional(),
        'iri-reference': z
          .string()
          .default('/wiki/Ῥόδος')
          .meta({ examples: ['/wiki/ῥόδον'] })
          .exactOptional(),
        uuid: z
          .uuid()
          .default('123e4567-e89b-12d3-a456-426614174000')
          .meta({ examples: ['123e4567-e89b-12d3-a456-426652340000'] })
          .exactOptional(),
        'uri-template': z
          .string()
          .default('http://example.com/search{?q,lang}')
          .meta({ examples: ['http://example.com/dictionary/{term:1}/{term}'] })
          .exactOptional(),
        'json-pointer': z
          .string()
          .default('#/foo')
          .meta({ examples: ['#/a~1b'] })
          .exactOptional(),
        'relative-json-pointer': z
          .string()
          .default('1/nested/objects')
          .meta({ examples: ['2/foo/0'] })
          .exactOptional(),
        regex: z
          .string()
          .default('/default/')
          .meta({ examples: ['/[Ee]xample/'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/oas-formats',
    describeRoute({
      summary: 'Formats defined by OAS',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      z.object({
        int32: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(12345)
          .meta({ examples: ['23456'] }),
        int64: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(3000000000n)
          .meta({ examples: ['4000000000'] })
          .exactOptional(),
        float: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(1)
          .meta({ examples: ['2.0'] })
          .exactOptional(),
        double: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(3000000000)
          .meta({ examples: ['4000000000.0'] })
          .exactOptional(),
        byte: z.string().exactOptional(),
        binary: z.file().exactOptional(),
        password: z
          .string()
          .meta({ examples: ['******'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/booleans',
    describeRoute({
      summary: 'Booleans',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      z.object({
        'tf-required': z
          .stringbool()
          .default(true)
          .meta({ examples: [false] }),
        'tf-optional': z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
