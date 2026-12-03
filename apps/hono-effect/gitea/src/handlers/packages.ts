import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
          type: Schema.optionalKey(
            Schema.Literals([
              'alpine',
              'arch',
              'cargo',
              'chef',
              'composer',
              'conan',
              'conda',
              'container',
              'cran',
              'debian',
              'generic',
              'go',
              'helm',
              'maven',
              'npm',
              'nuget',
              'pub',
              'pypi',
              'rpm',
              'rubygems',
              'swift',
              'terraform',
              'terraform-module',
              'vagrant',
            ]),
          ),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
  .delete(
    '/packages/:owner/:type/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/-/latest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/link/:repo_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          repo_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/unlink',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version/files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          type: Schema.String,
          name: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
