import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErreurSchema,
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../components'

export const subaccountHandler = new Hono()
  .put(
    '/subaccount',
    describeRoute({
      description: 'Edit a subaccount',
      operationId: 'subaccountEdit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubaccountResponseSchema)),
            },
          },
          description: 'Reponse OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErreurSchema)) },
          },
          description: 'Dysfonctionnement',
        },
      },
      summary: 'Edit a subaccount',
      tags: ['edit subaccount'],
    }),
    validator('json', Schema.toStandardSchemaV1(SubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccount',
    describeRoute({
      description: 'Ajoute un sous compte',
      operationId: 'subaccountAdd',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubaccountAddResponseSchema)),
            },
            exemple1: {
              examples: {
                response: {
                  value: {
                    etat: {
                      etat: {
                        code: 230,
                        subAccountId: 20150,
                        subAccountKeyId: 'a9bc68fe78',
                        subAccountLogin: 'marion.peltier.agence06',
                        tel: 'Le sous compte a ete ajoute',
                      },
                    },
                  },
                },
              },
            },
          },
          description: 'Reponse OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErreurSchema)) },
          },
          description: 'Dysfonctionnement',
        },
      },
      summary: 'Ajoute un sous compte',
      tags: ['add subaccount'],
    }),
    validator('json', Schema.toStandardSchemaV1(SubaccountAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
