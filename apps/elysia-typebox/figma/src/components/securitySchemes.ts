export const PersonalAccessTokenSecurityScheme = {
  type: 'apiKey',
  name: 'X-Figma-Token',
  in: 'header',
} as const

export const PlanAccessTokenSecurityScheme = {
  type: 'apiKey',
  name: 'X-Figma-Token',
  in: 'header',
} as const

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.figma.com/oauth',
      tokenUrl: 'https://api.figma.com/v1/oauth/token',
      refreshUrl: 'https://api.figma.com/v1/oauth/refresh',
      scopes: {
        'current_user:read': 'Read your name, email, and profile image.',
        'file_comments:read': 'Read the comments for files.',
        'file_comments:write': 'Post and delete comments and comment reactions in files.',
        'file_content:read': 'Read the contents of files, such as nodes and the editor type.',
        'file_duplicate:write':
          'Duplicate files into folders. Available only to private OAuth apps in an Enterprise plan.',
        'file_dev_resources:read': 'Read dev resources in files.',
        'file_dev_resources:write': 'Write to dev resources in files.',
        'file_metadata:read': 'Read metadata of files.',
        'file_variables:read':
          'Read variables in Figma file. Note: this is only available to members in Enterprise organizations.',
        'file_variables:write':
          'Write to variables in Figma file. Note: this is only available to members in Enterprise organizations.',
        'file_versions:read': 'Read the version history for files you can access.',
        'files:read':
          'Deprecated. Read files, projects, users, versions, comments, components & styles, and webhooks.',
        'library_analytics:read': 'Read library analytics data.',
        'library_assets:read': 'Read data of individual published components and styles.',
        'library_content:read': 'Read published components and styles of files.',
        'project_metadata:read': 'Read metadata of projects.',
        'projects:read': 'List projects and files in projects.',
        'folder_metadata:read': 'Read metadata of folders.',
        'folders:read': 'List folders and files in folders.',
        'folders:write':
          'Create folders. Available only to private OAuth apps in an Enterprise plan.',
        'team_library_content:read': 'Read published components and styles of teams.',
        'team_members:write':
          'Invite members to teams. Available only to private OAuth apps in an Enterprise plan.',
        'teams:read':
          'Read team metadata. Available to private OAuth apps in Professional, Organization, and Enterprise plans, and to plan access tokens in Organization and Enterprise plans.',
        'teams:write': 'Create teams. Available only to private OAuth apps in an Enterprise plan.',
        'webhooks:read': 'Read metadata of webhooks.',
        'webhooks:write': 'Create and manage webhooks.',
      },
    },
  },
} as const

export const OrgOAuth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.figma.com/oauth',
      tokenUrl: 'https://api.figma.com/v1/oauth/token',
      refreshUrl: 'https://api.figma.com/v1/oauth/refresh',
      scopes: { 'org:activity_log_read': 'Read activity logs in the organization.' },
    },
  },
} as const
