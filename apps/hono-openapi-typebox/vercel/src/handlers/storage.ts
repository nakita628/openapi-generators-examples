import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const storageHandler = new Hono()
  .get(
    '/storage/stores/:id',
    describeRoute({
      description: '',
      operationId: 'getStorageStoresById',
      security: [],
      summary: 'Get a store',
      tags: ['storage'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    store: Type.Object({
                      projectFilter: Type.Optional(
                        Type.Object({
                          git: Type.Optional(
                            Type.Object({
                              owners: Type.Optional(Type.Array(Type.String())),
                              providers: Type.Union([
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('bitbucket'),
                                    Type.Literal('github'),
                                    Type.Literal('gitlab'),
                                  ]),
                                ),
                                Type.Literal('*'),
                              ]),
                              repos: Type.Optional(Type.Array(Type.String())),
                            }),
                          ),
                        }),
                      ),
                      projectsMetadata: Type.Array(
                        Type.Object({
                          deployments: Type.Optional(
                            Type.Object({
                              actions: Type.Array(
                                Type.Object({
                                  environments: Type.Array(Type.String()),
                                  slug: Type.String(),
                                }),
                              ),
                              required: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            }),
                          ),
                          environments: Type.Array(Type.String()),
                          environmentVariables: Type.Array(Type.String()),
                          envVarPrefix: Type.Union([Type.String(), Type.Null()]),
                          framework: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal('actix-web'),
                                Type.Literal('angular'),
                                Type.Literal('ash'),
                                Type.Literal('astro'),
                                Type.Literal('axum'),
                                Type.Literal('blitzjs'),
                                Type.Literal('brunch'),
                                Type.Literal('bun'),
                                Type.Literal('container'),
                                Type.Literal('create-react-app'),
                                Type.Literal('django'),
                                Type.Literal('docusaurus'),
                                Type.Literal('docusaurus-2'),
                                Type.Literal('dojo'),
                                Type.Literal('eleventy'),
                                Type.Literal('elysia'),
                                Type.Literal('ember'),
                                Type.Literal('eve'),
                                Type.Literal('express'),
                                Type.Literal('factory-eve'),
                                Type.Literal('fastapi'),
                                Type.Literal('fasthtml'),
                                Type.Literal('fastify'),
                                Type.Literal('flask'),
                                Type.Literal('gatsby'),
                                Type.Literal('go'),
                                Type.Literal('gridsome'),
                                Type.Literal('h3'),
                                Type.Literal('hexo'),
                                Type.Literal('hono'),
                                Type.Literal('hugo'),
                                Type.Literal('hydrogen'),
                                Type.Literal('ionic-angular'),
                                Type.Literal('ionic-react'),
                                Type.Literal('jekyll'),
                                Type.Literal('koa'),
                                Type.Literal('mastra'),
                                Type.Literal('middleman'),
                                Type.Literal('nestjs'),
                                Type.Literal('nextjs'),
                                Type.Literal('nitro'),
                                Type.Literal('node'),
                                Type.Literal('nuxtjs'),
                                Type.Literal('parcel'),
                                Type.Literal('polymer'),
                                Type.Literal('preact'),
                                Type.Literal('python'),
                                Type.Literal('react-router'),
                                Type.Literal('redwoodjs'),
                                Type.Literal('remix'),
                                Type.Literal('ruby'),
                                Type.Literal('rust'),
                                Type.Literal('saber'),
                                Type.Literal('sanity'),
                                Type.Literal('sanity-v2'),
                                Type.Literal('sapper'),
                                Type.Literal('scully'),
                                Type.Literal('services'),
                                Type.Literal('solidstart'),
                                Type.Literal('solidstart-1'),
                                Type.Literal('stencil'),
                                Type.Literal('storybook'),
                                Type.Literal('svelte'),
                                Type.Literal('sveltekit'),
                                Type.Literal('sveltekit-1'),
                                Type.Literal('tanstack-start'),
                                Type.Literal('tanstack-start-lovable'),
                                Type.Literal('umijs'),
                                Type.Literal('vite'),
                                Type.Literal('vitepress'),
                                Type.Literal('vue'),
                                Type.Literal('vuepress'),
                                Type.Literal('xmcp'),
                                Type.Literal('zola'),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          id: Type.String(),
                          latestDeployment: Type.Optional(Type.String()),
                          makeEnvVarsSensitive: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          name: Type.String(),
                          projectId: Type.String(),
                          secretsOutdated: Type.Optional(Type.Literal(true)),
                        }),
                      ),
                      status: Type.Union([
                        Type.Union([
                          Type.Literal('available'),
                          Type.Literal('error'),
                          Type.Literal('initializing'),
                          Type.Literal('limits-exceeded-suspended'),
                          Type.Literal('limits-exceeded-suspended-store-count'),
                          Type.Literal('onboarding'),
                          Type.Literal('suspended'),
                          Type.Literal('uninstalled'),
                        ]),
                        Type.Null(),
                      ]),
                      totalConnectedProjects: Type.Optional(Type.Number()),
                      usageQuotaExceeded: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'skip-metadata': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'include-guides': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage/stores/blob',
    describeRoute({
      description: '',
      operationId: 'createStorageStoresBlob',
      security: [],
      summary: 'Create a Blob store',
      tags: ['storage'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    store: Type.Union([
                      Type.Object({
                        projectFilter: Type.Optional(
                          Type.Object({
                            git: Type.Optional(
                              Type.Object({
                                owners: Type.Optional(Type.Array(Type.String())),
                                providers: Type.Union([
                                  Type.Array(
                                    Type.Union([
                                      Type.Literal('bitbucket'),
                                      Type.Literal('github'),
                                      Type.Literal('gitlab'),
                                    ]),
                                  ),
                                  Type.Literal('*'),
                                ]),
                                repos: Type.Optional(Type.Array(Type.String())),
                              }),
                            ),
                          }),
                        ),
                        projectsMetadata: Type.Array(
                          Type.Object({
                            deployments: Type.Optional(
                              Type.Object({
                                actions: Type.Array(
                                  Type.Object({
                                    environments: Type.Array(Type.String()),
                                    slug: Type.String(),
                                  }),
                                ),
                                required: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                            ),
                            environments: Type.Array(Type.String()),
                            environmentVariables: Type.Array(Type.String()),
                            envVarPrefix: Type.Union([Type.String(), Type.Null()]),
                            framework: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Literal('actix-web'),
                                  Type.Literal('angular'),
                                  Type.Literal('ash'),
                                  Type.Literal('astro'),
                                  Type.Literal('axum'),
                                  Type.Literal('blitzjs'),
                                  Type.Literal('brunch'),
                                  Type.Literal('bun'),
                                  Type.Literal('container'),
                                  Type.Literal('create-react-app'),
                                  Type.Literal('django'),
                                  Type.Literal('docusaurus'),
                                  Type.Literal('docusaurus-2'),
                                  Type.Literal('dojo'),
                                  Type.Literal('eleventy'),
                                  Type.Literal('elysia'),
                                  Type.Literal('ember'),
                                  Type.Literal('eve'),
                                  Type.Literal('express'),
                                  Type.Literal('factory-eve'),
                                  Type.Literal('fastapi'),
                                  Type.Literal('fasthtml'),
                                  Type.Literal('fastify'),
                                  Type.Literal('flask'),
                                  Type.Literal('gatsby'),
                                  Type.Literal('go'),
                                  Type.Literal('gridsome'),
                                  Type.Literal('h3'),
                                  Type.Literal('hexo'),
                                  Type.Literal('hono'),
                                  Type.Literal('hugo'),
                                  Type.Literal('hydrogen'),
                                  Type.Literal('ionic-angular'),
                                  Type.Literal('ionic-react'),
                                  Type.Literal('jekyll'),
                                  Type.Literal('koa'),
                                  Type.Literal('mastra'),
                                  Type.Literal('middleman'),
                                  Type.Literal('nestjs'),
                                  Type.Literal('nextjs'),
                                  Type.Literal('nitro'),
                                  Type.Literal('node'),
                                  Type.Literal('nuxtjs'),
                                  Type.Literal('parcel'),
                                  Type.Literal('polymer'),
                                  Type.Literal('preact'),
                                  Type.Literal('python'),
                                  Type.Literal('react-router'),
                                  Type.Literal('redwoodjs'),
                                  Type.Literal('remix'),
                                  Type.Literal('ruby'),
                                  Type.Literal('rust'),
                                  Type.Literal('saber'),
                                  Type.Literal('sanity'),
                                  Type.Literal('sanity-v2'),
                                  Type.Literal('sapper'),
                                  Type.Literal('scully'),
                                  Type.Literal('services'),
                                  Type.Literal('solidstart'),
                                  Type.Literal('solidstart-1'),
                                  Type.Literal('stencil'),
                                  Type.Literal('storybook'),
                                  Type.Literal('svelte'),
                                  Type.Literal('sveltekit'),
                                  Type.Literal('sveltekit-1'),
                                  Type.Literal('tanstack-start'),
                                  Type.Literal('tanstack-start-lovable'),
                                  Type.Literal('umijs'),
                                  Type.Literal('vite'),
                                  Type.Literal('vitepress'),
                                  Type.Literal('vue'),
                                  Type.Literal('vuepress'),
                                  Type.Literal('xmcp'),
                                  Type.Literal('zola'),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                            id: Type.String(),
                            latestDeployment: Type.Optional(Type.String()),
                            makeEnvVarsSensitive: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            name: Type.String(),
                            projectId: Type.String(),
                            secretsOutdated: Type.Optional(Type.Literal(true)),
                          }),
                        ),
                        status: Type.Union([
                          Type.Union([
                            Type.Literal('available'),
                            Type.Literal('error'),
                            Type.Literal('initializing'),
                            Type.Literal('limits-exceeded-suspended'),
                            Type.Literal('limits-exceeded-suspended-store-count'),
                            Type.Literal('onboarding'),
                            Type.Literal('suspended'),
                            Type.Literal('uninstalled'),
                          ]),
                          Type.Null(),
                        ]),
                        totalConnectedProjects: Type.Optional(Type.Number()),
                        usageQuotaExceeded: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        access: Type.Optional(
                          Type.Union([Type.Literal('private'), Type.Literal('public')]),
                        ),
                        kind: Type.Optional(
                          Type.Union(
                            [Type.Literal('project-default'), Type.Literal('user-created')],
                            {
                              description:
                                'A project-default store is a private blob store that is lazily created per-project, uses OIDC auth instead of read-write tokens, and cannot be modified through standard store mutation APIs. Undefined for legacy stores.',
                            },
                          ),
                        ),
                        projectId: Type.Optional(
                          Type.String({
                            description:
                              'The project this store is scoped to. Set for project-default stores and user-created stores with enforced project association.',
                          }),
                        ),
                        count: Type.Number(),
                        isTokenExpired: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        region: Type.Union([
                          Type.Literal('arn1'),
                          Type.Literal('bom1'),
                          Type.Literal('cdg1'),
                          Type.Literal('cle1'),
                          Type.Literal('cpt1'),
                          Type.Literal('dub1'),
                          Type.Literal('dxb1'),
                          Type.Literal('fra1'),
                          Type.Literal('gru1'),
                          Type.Literal('hkg1'),
                          Type.Literal('hnd1'),
                          Type.Literal('iad1'),
                          Type.Literal('icn1'),
                          Type.Literal('kix1'),
                          Type.Literal('lhr1'),
                          Type.Literal('pdx1'),
                          Type.Literal('sfo1'),
                          Type.Literal('sin1'),
                          Type.Literal('syd1'),
                          Type.Literal('yul1'),
                        ]),
                        size: Type.Number(),
                      }),
                      Type.Null(),
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ maxLength: 70 }),
          region: Type.Optional(
            Type.Union([
              Type.Literal('arn1'),
              Type.Literal('bom1'),
              Type.Literal('cdg1'),
              Type.Literal('cle1'),
              Type.Literal('cpt1'),
              Type.Literal('dub1'),
              Type.Literal('dxb1'),
              Type.Literal('fra1'),
              Type.Literal('gru1'),
              Type.Literal('hkg1'),
              Type.Literal('hnd1'),
              Type.Literal('iad1'),
              Type.Literal('icn1'),
              Type.Literal('kix1'),
              Type.Literal('lhr1'),
              Type.Literal('pdx1'),
              Type.Literal('sfo1'),
              Type.Literal('sin1'),
              Type.Literal('syd1'),
              Type.Literal('yul1'),
            ]),
          ),
          access: Type.Optional(
            Type.Union([Type.Literal('public'), Type.Literal('private')], { default: 'public' }),
          ),
          projectId: Type.Optional(Type.String({ maxLength: 50 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage/stores/blob/:id',
    describeRoute({
      description: '',
      operationId: 'deleteStorageStoresBlobById',
      security: [],
      summary: 'Delete a Blob store',
      tags: ['storage'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ id: Type.String() }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
