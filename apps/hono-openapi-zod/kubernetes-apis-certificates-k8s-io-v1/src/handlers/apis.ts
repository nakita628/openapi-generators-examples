import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IoK8sApiCertificatesV1CertificateSigningRequestSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestListSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleListSchema,
  IoK8sApiCertificatesV1PodCertificateRequestSchema,
  IoK8sApiCertificatesV1PodCertificateRequestListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/certificates.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getCertificatesV1APIResources',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    describeRoute({
      description: 'list or watch objects of kind CertificateSigningRequest',
      operationId: 'listCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    describeRoute({
      description: 'create a CertificateSigningRequest',
      operationId: 'createCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    describeRoute({
      description: 'delete collection of CertificateSigningRequest',
      operationId: 'deleteCertificatesV1CollectionCertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    describeRoute({
      description: 'read the specified CertificateSigningRequest',
      operationId: 'readCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    describeRoute({
      description: 'replace the specified CertificateSigningRequest',
      operationId: 'replaceCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    describeRoute({
      description: 'delete a CertificateSigningRequest',
      operationId: 'deleteCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    describeRoute({
      description: 'partially update the specified CertificateSigningRequest',
      operationId: 'patchCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    describeRoute({
      description: 'read approval of the specified CertificateSigningRequest',
      operationId: 'readCertificatesV1CertificateSigningRequestApproval',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    describeRoute({
      description: 'replace approval of the specified CertificateSigningRequest',
      operationId: 'replaceCertificatesV1CertificateSigningRequestApproval',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    describeRoute({
      description: 'partially update approval of the specified CertificateSigningRequest',
      operationId: 'patchCertificatesV1CertificateSigningRequestApproval',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    describeRoute({
      description: 'read status of the specified CertificateSigningRequest',
      operationId: 'readCertificatesV1CertificateSigningRequestStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    describeRoute({
      description: 'replace status of the specified CertificateSigningRequest',
      operationId: 'replaceCertificatesV1CertificateSigningRequestStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    describeRoute({
      description: 'partially update status of the specified CertificateSigningRequest',
      operationId: 'patchCertificatesV1CertificateSigningRequestStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/clustertrustbundles',
    describeRoute({
      description: 'list or watch objects of kind ClusterTrustBundle',
      operationId: 'listCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/certificates.k8s.io/v1/clustertrustbundles',
    describeRoute({
      description: 'create a ClusterTrustBundle',
      operationId: 'createCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/clustertrustbundles',
    describeRoute({
      description: 'delete collection of ClusterTrustBundle',
      operationId: 'deleteCertificatesV1CollectionClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    describeRoute({
      description: 'read the specified ClusterTrustBundle',
      operationId: 'readCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    describeRoute({
      description: 'replace the specified ClusterTrustBundle',
      operationId: 'replaceCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    describeRoute({
      description: 'delete a ClusterTrustBundle',
      operationId: 'deleteCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    describeRoute({
      description: 'partially update the specified ClusterTrustBundle',
      operationId: 'patchCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    describeRoute({
      description: 'list or watch objects of kind PodCertificateRequest',
      operationId: 'listCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    describeRoute({
      description: 'create a PodCertificateRequest',
      operationId: 'createCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    describeRoute({
      description: 'delete collection of PodCertificateRequest',
      operationId: 'deleteCertificatesV1CollectionNamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    describeRoute({
      description: 'read the specified PodCertificateRequest',
      operationId: 'readCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    describeRoute({
      description: 'replace the specified PodCertificateRequest',
      operationId: 'replaceCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    describeRoute({
      description: 'delete a PodCertificateRequest',
      operationId: 'deleteCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    describeRoute({
      description: 'partially update the specified PodCertificateRequest',
      operationId: 'patchCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    describeRoute({
      description: 'read status of the specified PodCertificateRequest',
      operationId: 'readCertificatesV1NamespacedPodCertificateRequestStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    describeRoute({
      description: 'replace status of the specified PodCertificateRequest',
      operationId: 'replaceCertificatesV1NamespacedPodCertificateRequestStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    describeRoute({
      description: 'partially update status of the specified PodCertificateRequest',
      operationId: 'patchCertificatesV1NamespacedPodCertificateRequestStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/podcertificaterequests',
    describeRoute({
      description: 'list or watch objects of kind PodCertificateRequest',
      operationId: 'listCertificatesV1PodCertificateRequestForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests',
    describeRoute({
      description:
        "watch individual changes to a list of CertificateSigningRequest. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1CertificateSigningRequestList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests/:name',
    describeRoute({
      description:
        "watch changes to an object of kind CertificateSigningRequest. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCertificatesV1CertificateSigningRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/clustertrustbundles',
    describeRoute({
      description:
        "watch individual changes to a list of ClusterTrustBundle. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1ClusterTrustBundleList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/clustertrustbundles/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ClusterTrustBundle. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCertificatesV1ClusterTrustBundle',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/namespaces/:namespace/podcertificaterequests',
    describeRoute({
      description:
        "watch individual changes to a list of PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1NamespacedPodCertificateRequestList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/namespaces/:namespace/podcertificaterequests/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCertificatesV1NamespacedPodCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/podcertificaterequests',
    describeRoute({
      description:
        "watch individual changes to a list of PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1PodCertificateRequestListForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['certificates_v1'],
    }),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
