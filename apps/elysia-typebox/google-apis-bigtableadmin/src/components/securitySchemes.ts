export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.instance':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
    },
  },
  type: 'oauth2',
} as const

export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.instance':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-bigtable.admin':
          'Administer your Cloud Bigtable tables and clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.cluster':
          'Administer your Cloud Bigtable clusters',
        'https://www.googleapis.com/auth/cloud-bigtable.admin.table':
          'Administer your Cloud Bigtable tables',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
