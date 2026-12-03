import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    describeRoute({
      description: 'Decode a Barcode image and return the cotents if successful',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {\n    "total": 1\n  },\n  "contents": [\n      {\n               "value": 234567,\n               "format": \'C39\',\n               "content_type": "number"\n      }\n  ]\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}              ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Barcode'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          barimage: Schema.instanceOf(File).annotate({
            description: 'Barcode image to decode and get the content value',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/barcode/decode/types',
    describeRoute({
      description: 'Get the supported barcode types for the decoding process.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {"total":28},\n  "contents": \n  {\n     "types":\n     {\n       "C39":"Code 39",\n       "C39CKSUM":"Code 39 with Checksum",\n       "C39E":"Extended Code 39",\n       "C39ECKSUM":"Extended Code 39 With Checksum",\n       "C93":"Code 93",\n       "I25":"Interleaved 2 of 5",\n       "I25CKSUM":"Interleaved 2 of 5 with Checksum",\n       "C128":"Code 128 (Standard)",\n       "C128A":"Code 128-A",\n       "C128B":"Code 128-B",\n       "C128C":"Code 128-C",\n       "CODABAR":"CODABAR"\n       \n     }\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                    ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Barcode'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/barcode/encode',
    describeRoute({
      description: 'Get a Bar Code image for the given barcode number',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "success": {\n        "total": 1\n    },\n    "contents": [\n        {\n            "encoding": "base64",\n            "format": "png",\n            "content": "",\n        }\n    ]\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}                    ',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Barcode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String,
          barcodeformat: Schema.optionalKey(Schema.String),
          outputformat: Schema.optionalKey(Schema.String),
          widthfactor: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          totalheight: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/barcode/encode/types',
    describeRoute({
      description: 'Get the supported barcode types for encoding / image generation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "success": {"total":28},\n  "contents": {"types":\n       {\n          "C39":"Code 39",\n          "C39CKSUM":"Code 39 with Checksum",\n          "C39E":"Extended Code 39",\n          "C39ECKSUM":"Extended Code 39 With Checksum",\n          "C93":"Code 93",\n          "S25":"Standard 2 of 5",\n          "S25CKSUM":"Standard 2 of 5 with Checksum",\n          "I25":"Interleaved 2 of 5",\n          "I25CKSUM":"Interleaved 2 of 5 with Checksum",\n          "UPCA":"UPC-A",\n          "UPCE":"UPC-E",\n          "C128":"Code 128 (Standard)",\n          "C128A":"Code 128-A",\n          "C128B":"Code 128-B",\n          "C128C":"Code 128-C",\n          "EAN8":"EAN-8",\n          "EAN13":"EAN-13",\n          "MSI":"MSI Plessey",\n          "MSICKSUM":"MSI with Checksum",\n          "POSTNET":"POSTNET",\n          "PLANET":"PLANET",\n          "RMS4CC":"RMS4CC \\/ CBC",\n          "KIX":"KIX",\n          "IMB":"IMB",\n          "CODABAR":"CODABAR",\n          "CODE11":"Code 11",\n          "PHARMA":"Pharma One-Track",\n          "PHARMA2T":"Pharma Two-Track"\n       }\n  }\n}',
                },
              },
            },
          },
          description: '200  response',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "error": {\n        "code": 401,\n        "message": "Unauthorized"\n    }\n}',
                },
              },
            },
          },
          description: '401  response',
        },
      },
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
      tags: ['Barcode'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
