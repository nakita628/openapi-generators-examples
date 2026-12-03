export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/admin.chrome.printers':
          'See, add, edit, and permanently delete the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.chrome.printers.readonly':
          'See the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.directory.customer':
          'View and manage customer related information',
        'https://www.googleapis.com/auth/admin.directory.customer.readonly':
          'View customer related information',
        'https://www.googleapis.com/auth/admin.directory.device.chromeos':
          "View and manage your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly':
          "View your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile':
          "View and manage your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile.action':
          'Manage your mobile devices by performing administrative tasks',
        'https://www.googleapis.com/auth/admin.directory.device.mobile.readonly':
          "View your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.domain':
          'View and manage the provisioning of domains for your customers',
        'https://www.googleapis.com/auth/admin.directory.domain.readonly':
          'View domains related to your customers',
        'https://www.googleapis.com/auth/admin.directory.group':
          'View and manage the provisioning of groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member':
          'View and manage group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member.readonly':
          'View group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.readonly':
          'View groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit':
          'View and manage organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit.readonly':
          'View organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar':
          'View and manage the provisioning of calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly':
          'View calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement':
          'Manage delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly':
          'View delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.user':
          'View and manage the provisioning of users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias':
          'View and manage user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias.readonly':
          'View user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.readonly':
          'See info about users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.security':
          'Manage data access permissions for users on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema':
          'View and manage the provisioning of user schemas on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema.readonly':
          'View user schemas on your domain',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
        'https://www.googleapis.com/auth/admin.chrome.printers':
          'See, add, edit, and permanently delete the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.chrome.printers.readonly':
          'See the printers that your organization can use with Chrome',
        'https://www.googleapis.com/auth/admin.directory.customer':
          'View and manage customer related information',
        'https://www.googleapis.com/auth/admin.directory.customer.readonly':
          'View customer related information',
        'https://www.googleapis.com/auth/admin.directory.device.chromeos':
          "View and manage your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.chromeos.readonly':
          "View your Chrome OS devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile':
          "View and manage your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.device.mobile.action':
          'Manage your mobile devices by performing administrative tasks',
        'https://www.googleapis.com/auth/admin.directory.device.mobile.readonly':
          "View your mobile devices' metadata",
        'https://www.googleapis.com/auth/admin.directory.domain':
          'View and manage the provisioning of domains for your customers',
        'https://www.googleapis.com/auth/admin.directory.domain.readonly':
          'View domains related to your customers',
        'https://www.googleapis.com/auth/admin.directory.group':
          'View and manage the provisioning of groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member':
          'View and manage group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.member.readonly':
          'View group subscriptions on your domain',
        'https://www.googleapis.com/auth/admin.directory.group.readonly':
          'View groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit':
          'View and manage organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.orgunit.readonly':
          'View organization units on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar':
          'View and manage the provisioning of calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.resource.calendar.readonly':
          'View calendar resources on your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement':
          'Manage delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.rolemanagement.readonly':
          'View delegated admin roles for your domain',
        'https://www.googleapis.com/auth/admin.directory.user':
          'View and manage the provisioning of users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias':
          'View and manage user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.alias.readonly':
          'View user aliases on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.readonly':
          'See info about users on your domain',
        'https://www.googleapis.com/auth/admin.directory.user.security':
          'Manage data access permissions for users on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema':
          'View and manage the provisioning of user schemas on your domain',
        'https://www.googleapis.com/auth/admin.directory.userschema.readonly':
          'View user schemas on your domain',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
