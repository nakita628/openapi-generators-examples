import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const firmwareHandler = new Hono()
  .get(
    '/firmware/:firmware_hash/accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/config-issues',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/expired-certs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/private-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              '90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/risk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              'af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/weak-certs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              '52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/weak-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firmware_hash: Schema.String.annotate({
            description: 'SHA2 hash of device firmware',
            jsonSchemaExamples: [
              '852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
