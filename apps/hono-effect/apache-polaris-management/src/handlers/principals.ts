import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreatePrincipalRequestSchema,
  UpdatePrincipalRequestSchema,
  ResetPrincipalRequestSchema,
  GrantPrincipalRoleRequestSchema,
} from '../components'

export const principalsHandler = new Hono()
  .get('/principals', (c) => { throw new Error('Not implemented') })
  .post(
    '/principals',
    sValidator('json', Schema.toStandardSchemaV1(CreatePrincipalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePrincipalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/rotate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetPrincipalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName/principal-roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName/principal-roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GrantPrincipalRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName/principal-roles/:principalRoleName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
