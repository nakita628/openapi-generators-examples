import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  VcsV1GetCommitRequestSchema,
  VcsV1GetCommitsRequestSchema,
  VcsV1GetFileRequestSchema,
  VcsV1GithubAppRequestSchema,
  VcsV1GithubLoginRequestSchema,
  VcsV1GithubRefreshRequestSchema,
} from '../components'

export const vcsV1VcsServiceHandler = new Hono()
  .post(
    '/vcs.v1.VCSService/GetCommit',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VcsV1GetCommitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GetCommits',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VcsV1GetCommitsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GetFile',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VcsV1GetFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GithubApp',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VcsV1GithubAppRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GithubLogin',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VcsV1GithubLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GithubRefresh',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VcsV1GithubRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
