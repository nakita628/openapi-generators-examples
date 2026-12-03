export const CertIdListExample = {
  value: {
    certs: [
      '5e9d9544a1dcd60001d0ed20a6ab77653d5da938f452bb8cc9b55b0630a6743dabd8dc92bfb025abb09ce035',
      '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    ],
  },
} as const

export const CertificateBasicListExample = {
  value: {
    certs: [
      {
        dns_names: ['example.com', 'www.example.com'],
        has_private: true,
        id: '5e9d9544a1dcd60001d0ed20a6ab77653d5da938f452bb8cc9b55b0630a6743dabd8dc92bfb025abb09ce035',
        is_ca: false,
        issuer_cn: 'Issuer 1',
        not_after: '2024-01-01T00:00:00Z',
        not_before: '2023-01-01T00:00:00Z',
        subject_cn: 'Subject 1',
      },
      {
        dns_names: ['example.org', 'www.example.org'],
        has_private: false,
        id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
        is_ca: true,
        issuer_cn: 'Issuer 2',
        not_after: '2024-02-01T00:00:00Z',
        not_before: '2023-02-01T00:00:00Z',
        subject_cn: 'Subject 2',
      },
    ],
  },
} as const

export const CertificateMetaExampleExample = {
  value: {
    dns_names: ['.*tyk.io'],
    fingerprint: '7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    has_private: false,
    id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
    is_ca: false,
    issuer: {
      CommonName: 'tyk.io',
      Country: ['Peachtree'],
      ExtraNames: null,
      Locality: null,
      Names: [
        { Type: [2, 5, 4, 6], Value: 'Peachtree' },
        { Type: [2, 5, 4, 10], Value: 'tyk' },
        { Type: [2, 5, 4, 11], Value: 'tyk' },
        { Type: [2, 5, 4, 3], Value: 'tyk.io' },
        { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
      ],
      Organization: ['tyk'],
      OrganizationalUnit: ['tyk'],
      PostalCode: null,
      Province: null,
      SerialNumber: '',
      StreetAddress: null,
    },
    not_after: '2034-03-26T08:46:37Z',
    not_before: '2024-03-25T08:46:37Z',
    subject: {
      CommonName: 'tyk.io',
      Country: ['Peachtree'],
      ExtraNames: null,
      Locality: null,
      Names: [
        { Type: [2, 5, 4, 6], Value: 'Peachtree' },
        { Type: [2, 5, 4, 10], Value: 'tyk' },
        { Type: [2, 5, 4, 11], Value: 'tyk' },
        { Type: [2, 5, 4, 3], Value: 'tyk.io' },
        { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
      ],
      Organization: ['tyk'],
      OrganizationalUnit: ['tyk'],
      PostalCode: null,
      Province: null,
      SerialNumber: '',
      StreetAddress: null,
    },
  },
} as const

export const CertificateMetaListExampleExample = {
  value: [
    {
      dns_names: ['.*tyk.io'],
      fingerprint: '7c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      has_private: false,
      id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
      is_ca: false,
      issuer: {
        CommonName: 'tyk.io',
        Country: ['Peachtree'],
        ExtraNames: null,
        Locality: null,
        Names: [
          { Type: [2, 5, 4, 6], Value: 'Peachtree' },
          { Type: [2, 5, 4, 10], Value: 'tyk' },
          { Type: [2, 5, 4, 11], Value: 'tyk' },
          { Type: [2, 5, 4, 3], Value: 'tyk.io' },
          { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
        ],
        Organization: ['tyk'],
        OrganizationalUnit: ['tyk'],
        PostalCode: null,
        Province: null,
        SerialNumber: '',
        StreetAddress: null,
      },
      not_after: '2034-03-26T08:46:37Z',
      not_before: '2024-03-25T08:46:37Z',
      subject: {
        CommonName: 'tyk.io',
        Country: ['Peachtree'],
        ExtraNames: null,
        Locality: null,
        Names: [
          { Type: [2, 5, 4, 6], Value: 'Peachtree' },
          { Type: [2, 5, 4, 10], Value: 'tyk' },
          { Type: [2, 5, 4, 11], Value: 'tyk' },
          { Type: [2, 5, 4, 3], Value: 'tyk.io' },
          { Type: [1, 2, 840, 113549, 1, 9, 1], Value: 'support@tyk.io' },
        ],
        Organization: ['tyk'],
        OrganizationalUnit: ['tyk'],
        PostalCode: null,
        Province: null,
        SerialNumber: '',
        StreetAddress: null,
      },
    },
  ],
} as const

export const OasExampleExample = {
  value: {
    components: {
      securitySchemes: {
        bearerAuth: { description: 'The API Access Credentials', scheme: 'bearer', type: 'http' },
      },
    },
    info: { description: 'This is a sample OAS.', title: 'OAS Sample', version: '1.0.0' },
    openapi: '3.0.3',
    paths: {
      '/api/sample/users': {
        get: {
          operationId: 'getUsers',
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    items: { properties: { name: { type: 'string' } }, type: 'object' },
                    type: 'array',
                  },
                },
              },
              description: 'fetched users',
            },
          },
          summary: 'Get users',
          tags: ['users'],
        },
      },
    },
    security: [{ bearerAuth: [] }],
    servers: [{ url: 'https://localhost:8080' }],
    'x-tyk-api-gateway': {
      info: { name: 'user', state: { active: true } },
      server: { listenPath: { strip: true, value: '/user-test/' } },
      upstream: { url: 'https://localhost:8080' },
    },
  },
} as const

export const OasExampleListExample = {
  value: [
    {
      components: {
        securitySchemes: {
          bearerAuth: { description: 'The API Access Credentials', scheme: 'bearer', type: 'http' },
        },
      },
      info: { description: 'This is a sample OAS.', title: 'OAS Sample', version: '1.0.0' },
      openapi: '3.0.3',
      paths: {
        '/api/sample/users': {
          get: {
            operationId: 'getUsers',
            responses: {
              '200': {
                content: {
                  'application/json': {
                    schema: {
                      items: { properties: { name: { type: 'string' } }, type: 'object' },
                      type: 'array',
                    },
                  },
                },
                description: 'fetched users',
              },
            },
            summary: 'Get users',
            tags: ['users'],
          },
        },
      },
      security: [{ bearerAuth: [] }],
      servers: [{ url: 'https://localhost:8080' }],
      'x-tyk-api-gateway': {
        info: { name: 'user', state: { active: true } },
        server: { listenPath: { strip: true, value: '/user-test/' } },
        upstream: { url: 'https://localhost:8080' },
      },
    },
  ],
} as const

export const PaginatedTokenExampleExample = {
  value: {
    Pagination: { page_num: 1, page_size: 100, page_total: 0 },
    Tokens: [
      { code: '5a7d110be6355b0c071cc339327563cb45174ae387f52f87a80d2496', expires: 1518158407 },
      { code: '5a7d110be6355b0c071cc33988884222b0cf436eba7979c6c51d6dbd', expires: 1518158594 },
      { code: '5a7d110be6355b0c071cc33990bac8b5261041c5a7d585bff291fec4', expires: 1518158638 },
      { code: '5a7d110be6355b0c071cc339a66afe75521f49388065a106ef45af54', expires: 1518159792 },
    ],
  },
} as const

export const PoliciesExampleExample = {
  value: [
    {
      _id: '',
      access_rights: {
        '8ddd91f3cda9453442c477b06c4e2da4': {
          allowance_scope: '',
          allowed_types: [],
          allowed_urls: [{ methods: ['GET'], url: '/users' }],
          api_id: '8ddd91f3cda9453442c477b06c4e2da4',
          api_name: 'Itachi api',
          disable_introspection: false,
          field_access_rights: [],
          limit: {
            max_query_depth: 0,
            per: 0,
            quota_max: 0,
            quota_remaining: 0,
            quota_renewal_rate: 0,
            quota_renews: 0,
            rate: 0,
            smoothing: { delay: 30, enabled: false, step: 100, threshold: 500, trigger: 0.8 },
            throttle_interval: 0,
            throttle_retry_limit: 0,
          },
          restricted_types: [],
          versions: ['Default'],
        },
      },
      active: true,
      enable_http_signature_validation: false,
      graphql_access_rights: null,
      hmac_enabled: false,
      id: '5ead7120575961000181867e',
      is_inactive: false,
      key_expires_in: 2592000,
      last_updated: '1716980105',
      max_query_depth: -1,
      meta_data: { user_type: 'mobile_user' },
      name: 'Sample policy',
      org_id: '664a14650619d40001f1f00f',
      partitions: { acl: true, complexity: false, per_api: false, quota: true, rate_limit: true },
      per: 60,
      quota_max: 10000,
      quota_renewal_rate: 3600,
      rate: 1000,
      smoothing: { delay: 30, enabled: false, step: 100, threshold: 500, trigger: 0.8 },
      tags: ['security'],
      throttle_interval: 10,
      throttle_retry_limit: 10,
    },
  ],
} as const

export const TokenListExampleExample = {
  value: [
    { code: '5a7d110be6355b0c071cc339327563cb45174ae387f52f87a80d2496', expires: 1518158407 },
    { code: '5a7d110be6355b0c071cc33988884222b0cf436eba7979c6c51d6dbd', expires: 1518158594 },
    { code: '5a7d110be6355b0c071cc33990bac8b5261041c5a7d585bff291fec4', expires: 1518158638 },
    { code: '5a7d110be6355b0c071cc339a66afe75521f49388065a106ef45af54', expires: 1518159792 },
  ],
} as const
