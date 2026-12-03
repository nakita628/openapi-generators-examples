import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreatePrincipalRoleRequestSchema,
  UpdatePrincipalRoleRequestSchema,
  GrantCatalogRoleRequestSchema,
} from '../components'

export const principalRolesHandler = new Hono()
  .get('/principal-roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/principal-roles',
    sValidator('json', Schema.toStandardSchemaV1(CreatePrincipalRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .put(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    sValidator('json', Schema.toStandardSchemaV1(UpdatePrincipalRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/principal-roles/:principalRoleName/principals',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogName: Schema.String.check(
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
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogName: Schema.String.check(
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
    sValidator('json', Schema.toStandardSchemaV1(GrantCatalogRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogRoleName: Schema.String.check(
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
