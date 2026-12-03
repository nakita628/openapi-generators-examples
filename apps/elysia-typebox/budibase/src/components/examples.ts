export const ApplicationExample = {
  value: {
    data: {
      _id: 'app_metadata',
      appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
      version: '1.0.58-alpha.0',
      name: 'App name',
      url: '/url',
      tenantId: 'default',
      updatedAt: '2022-02-22T13:00:54.035Z',
      createdAt: '2022-02-11T18:02:26.961Z',
      status: 'development',
    },
  },
} as const

export const ApplicationsExample = {
  value: {
    data: [
      {
        _id: 'app_metadata',
        appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
        version: '1.0.58-alpha.0',
        name: 'App name',
        url: '/url',
        tenantId: 'default',
        updatedAt: '2022-02-22T13:00:54.035Z',
        createdAt: '2022-02-11T18:02:26.961Z',
        status: 'development',
      },
    ],
  },
} as const

export const WorkspaceExample = {
  value: {
    data: {
      _id: 'app_metadata',
      appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
      version: '1.0.58-alpha.0',
      name: 'App name',
      url: '/url',
      tenantId: 'default',
      updatedAt: '2022-02-22T13:00:54.035Z',
      createdAt: '2022-02-11T18:02:26.961Z',
      status: 'development',
    },
  },
} as const

export const WorkspacesExample = {
  value: {
    data: [
      {
        _id: 'app_metadata',
        appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
        version: '1.0.58-alpha.0',
        name: 'App name',
        url: '/url',
        tenantId: 'default',
        updatedAt: '2022-02-22T13:00:54.035Z',
        createdAt: '2022-02-11T18:02:26.961Z',
        status: 'development',
      },
    ],
  },
} as const

export const DeploymentOutputExample = {
  value: {
    data: { _id: 'ef12381f934b4f129675cdbb76eff3c2', status: 'SUCCESS', appUrl: '/app-url' },
  },
} as const

export const InputRowExample = {
  value: {
    _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
    type: 'row',
    tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
    name: 'Mike',
    age: 30,
    relationship: ['ro_ta_...'],
  },
} as const

export const RowExample = {
  value: {
    data: {
      _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
      type: 'row',
      tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
      name: 'Mike',
      age: 30,
      relationship: [{ primaryDisplay: 'Joe', _id: 'ro_ta_...' }],
    },
  },
} as const

export const EnrichedRowExample = {
  value: {
    data: {
      _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
      name: 'eg',
      tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
      type: 'row',
      relationship: [
        {
          _id: 'ro_ta_users_us_8f3d717147d74d759d8cef5b6712062f',
          name: 'Joe',
          tableId: 'ta_users',
          internal: [
            {
              _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
              primaryDisplay: 'eg',
            },
          ],
        },
      ],
    },
  },
} as const

export const RowsExample = {
  value: {
    data: [
      {
        _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
        type: 'row',
        tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
        name: 'Mike',
        age: 30,
        relationship: [{ primaryDisplay: 'Joe', _id: 'ro_ta_...' }],
      },
    ],
    hasNextPage: true,
    bookmark: 10,
  },
} as const

export const TableExample = {
  value: {
    data: {
      _id: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
      name: 'People',
      schema: {
        name: { type: 'string', name: 'name' },
        age: { type: 'number', name: 'age' },
        relationship: {
          type: 'link',
          name: 'relationship',
          tableId: 'ta_...',
          fieldName: 'relatedColumn',
          relationshipType: 'many-to-many',
        },
      },
    },
  },
} as const

export const TablesExample = {
  value: {
    data: [
      {
        _id: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
        name: 'People',
        schema: {
          name: { type: 'string', name: 'name' },
          age: { type: 'number', name: 'age' },
          relationship: {
            type: 'link',
            name: 'relationship',
            tableId: 'ta_...',
            fieldName: 'relatedColumn',
            relationshipType: 'many-to-many',
          },
        },
      },
    ],
  },
} as const

export const QueryExample = {
  value: {
    data: {
      _id: 'query_datasource_plus_4d8be0c506b9465daf4bf84d890fdab6_454854487c574d45bc4029b1e153219e',
      datasourceId: 'datasource_plus_4d8be0c506b9465daf4bf84d890fdab6',
      parameters: [],
      fields: { sql: 'select * from persons' },
      queryVerb: 'read',
      name: 'Help',
      schema: {
        personid: { name: 'personid', type: 'string' },
        lastname: { name: 'lastname', type: 'string' },
        firstname: { name: 'firstname', type: 'string' },
        address: { name: 'address', type: 'string' },
        city: { name: 'city', type: 'string' },
      },
      transformer: 'return data',
      readable: true,
    },
  },
} as const

export const QueriesExample = {
  value: {
    data: [
      {
        _id: 'query_datasource_plus_4d8be0c506b9465daf4bf84d890fdab6_454854487c574d45bc4029b1e153219e',
        datasourceId: 'datasource_plus_4d8be0c506b9465daf4bf84d890fdab6',
        parameters: [],
        fields: { sql: 'select * from persons' },
        queryVerb: 'read',
        name: 'Help',
        schema: {
          personid: { name: 'personid', type: 'string' },
          lastname: { name: 'lastname', type: 'string' },
          firstname: { name: 'firstname', type: 'string' },
          address: { name: 'address', type: 'string' },
          city: { name: 'city', type: 'string' },
        },
        transformer: 'return data',
        readable: true,
      },
    ],
  },
} as const

export const RestResponseExample = {
  value: {
    data: [{ value: "<html lang='en-GB'></html>" }],
    pagination: { cursor: '2' },
    raw: "<html lang='en-GB'></html>",
    headers: { 'content-type': 'text/html; charset=ISO-8859-1' },
  },
} as const

export const SqlResponseExample = {
  value: {
    data: [
      {
        personid: 1,
        lastname: 'Hughes',
        firstname: 'Mike',
        address: '123 Fake Street',
        city: 'Belfast',
      },
      {
        personid: 2,
        lastname: 'Smith',
        firstname: 'John',
        address: '64 Updown Road',
        city: 'Dublin',
      },
    ],
  },
} as const

export const UserExample = {
  value: {
    data: {
      _id: 'us_693a73206518477283a8d5ae31103252',
      email: 'test@example.com',
      roles: { app_957b12f943d348faa61db7e18e088d0f: 'BASIC' },
      builder: { global: false },
      admin: { global: true },
      tenantId: 'default',
      status: 'active',
      budibaseAccess: true,
      csrfToken: '9c70291d-7137-48f9-9166-99ab5473a3d4',
      userId: 'us_693a73206518477283a8d5ae31103252',
      roleId: 'ADMIN',
      role: { _id: 'ADMIN', name: 'Admin', permissionId: 'admin', inherits: 'POWER' },
    },
  },
} as const

export const UsersExample = {
  value: {
    data: [
      {
        _id: 'us_693a73206518477283a8d5ae31103252',
        email: 'test@example.com',
        roles: { app_957b12f943d348faa61db7e18e088d0f: 'BASIC' },
        builder: { global: false },
        admin: { global: true },
        tenantId: 'default',
        status: 'active',
        budibaseAccess: true,
        csrfToken: '9c70291d-7137-48f9-9166-99ab5473a3d4',
        userId: 'us_693a73206518477283a8d5ae31103252',
        roleId: 'ADMIN',
        role: { _id: 'ADMIN', name: 'Admin', permissionId: 'admin', inherits: 'POWER' },
      },
    ],
  },
} as const

export const MetricsExample = {
  value:
    '# HELP budibase_os_uptime Time in seconds that the host operating system has been up.\n# TYPE budibase_os_uptime counter\nbudibase_os_uptime 54958\n# HELP budibase_os_free_mem Bytes of memory free for usage on the host operating system.\n# TYPE budibase_os_free_mem gauge\nbudibase_os_free_mem 804507648\n# HELP budibase_os_total_mem Total bytes of memory on the host operating system.\n# TYPE budibase_os_total_mem gauge\nbudibase_os_total_mem 16742404096\n# HELP budibase_os_used_mem Total bytes of memory in use on the host operating system.\n# TYPE budibase_os_used_mem gauge\nbudibase_os_used_mem 15937896448\n# HELP budibase_os_load1 Host operating system load average.\n# TYPE budibase_os_load1 gauge\nbudibase_os_load1 1.91\n# HELP budibase_os_load5 Host operating system load average.\n# TYPE budibase_os_load5 gauge\nbudibase_os_load5 1.75\n# HELP budibase_os_load15 Host operating system load average.\n# TYPE budibase_os_load15 gauge\nbudibase_os_load15 1.56\n# HELP budibase_tenant_user_count The number of users created.\n# TYPE budibase_tenant_user_count gauge\nbudibase_tenant_user_count 1\n# HELP budibase_tenant_app_count The number of apps created by a user.\n# TYPE budibase_tenant_app_count gauge\nbudibase_tenant_app_count 2\n# HELP budibase_tenant_production_app_count The number of apps a user has published.\n# TYPE budibase_tenant_production_app_count gauge\nbudibase_tenant_production_app_count 1\n# HELP budibase_tenant_dev_app_count The number of apps a user has unpublished in development.\n# TYPE budibase_tenant_dev_app_count gauge\nbudibase_tenant_dev_app_count 1\n# HELP budibase_tenant_db_count The number of couchdb databases including global tables such as _users.\n# TYPE budibase_tenant_db_count gauge\nbudibase_tenant_db_count 3\n# HELP budibase_quota_usage_apps The number of apps created.\n# TYPE budibase_quota_usage_apps gauge\nbudibase_quota_usage_apps 1\n# HELP budibase_quota_limit_apps The limit on the number of apps that can be created.\n# TYPE budibase_quota_limit_apps gauge\nbudibase_quota_limit_apps 9007199254740991\n# HELP budibase_quota_usage_rows The number of database rows used from the quota.\n# TYPE budibase_quota_usage_rows gauge\nbudibase_quota_usage_rows 0\n# HELP budibase_quota_limit_rows The limit on the number of rows that can be created.\n# TYPE budibase_quota_limit_rows gauge\nbudibase_quota_limit_rows 9007199254740991\n# HELP budibase_quota_usage_plugins The number of plugins in use.\n# TYPE budibase_quota_usage_plugins gauge\nbudibase_quota_usage_plugins 0\n# HELP budibase_quota_limit_plugins The limit on the number of plugins that can be created.\n# TYPE budibase_quota_limit_plugins gauge\nbudibase_quota_limit_plugins 9007199254740991\n# HELP budibase_quota_usage_user_groups The number of user groups created.\n# TYPE budibase_quota_usage_user_groups gauge\nbudibase_quota_usage_user_groups 0\n# HELP budibase_quota_limit_user_groups The limit on the number of user groups that can be created.\n# TYPE budibase_quota_limit_user_groups gauge\nbudibase_quota_limit_user_groups 9007199254740991\n# HELP budibase_quota_usage_queries The number of queries used in the current month.\n# TYPE budibase_quota_usage_queries gauge\nbudibase_quota_usage_queries 0\n# HELP budibase_quota_limit_queries The limit on the number of queries for the current month.\n# TYPE budibase_quota_limit_queries gauge\nbudibase_quota_limit_queries 9007199254740991\n# HELP budibase_quota_usage_automations The number of automations used in the current month.\n# TYPE budibase_quota_usage_automations gauge\nbudibase_quota_usage_automations 0\n# HELP budibase_quota_limit_automations The limit on the number of automations that can be created.\n# TYPE budibase_quota_limit_automations gauge\nbudibase_quota_limit_automations 9007199254740991\n',
} as const

export const ViewExample = {
  value: {
    data: {
      name: 'peopleView',
      tableId: 'ta_896a325f7e8147d2a2cda93c5d236511',
      schema: {
        name: { visible: true, readonly: false, order: 1, width: 300 },
        age: { visible: true, readonly: true, order: 2, width: 200 },
        salary: { visible: false, readonly: false },
      },
      query: {
        logicalOperator: 'all',
        onEmptyFilter: 'none',
        groups: [
          {
            logicalOperator: 'any',
            filters: [
              { operator: 'string', field: 'name', value: 'John' },
              { operator: 'range', field: 'age', value: { low: 18, high: 100 } },
            ],
          },
        ],
      },
      primaryDisplay: 'name',
    },
  },
} as const

export const ViewsExample = {
  value: {
    data: [
      {
        name: 'peopleView',
        tableId: 'ta_896a325f7e8147d2a2cda93c5d236511',
        schema: {
          name: { visible: true, readonly: false, order: 1, width: 300 },
          age: { visible: true, readonly: true, order: 2, width: 200 },
          salary: { visible: false, readonly: false },
        },
        query: {
          logicalOperator: 'all',
          onEmptyFilter: 'none',
          groups: [
            {
              logicalOperator: 'any',
              filters: [
                { operator: 'string', field: 'name', value: 'John' },
                { operator: 'range', field: 'age', value: { low: 18, high: 100 } },
              ],
            },
          ],
        },
        primaryDisplay: 'name',
      },
    ],
  },
} as const

export const UserGroupsExample = {
  value: {
    data: [{ _id: 'gr_engineering', name: 'Engineering', isDefault: false, managedByScim: false }],
  },
} as const
