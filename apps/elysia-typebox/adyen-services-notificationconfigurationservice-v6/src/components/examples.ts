export const PostCreateNotificationConfigurationBasicExample = {
  summary: 'Create a notification configuration',
  value: {
    configurationDetails: {
      active: true,
      description: 'Unique description 123',
      eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
      notifyURL: 'https://www.adyen.com/notification-handler',
      notifyUsername: 'testUserName',
      notifyPassword: 'testPassword',
      sslProtocol: 'TLSv13',
    },
  },
} as const

export const PostCreateNotificationConfigurationBasic200Example = {
  summary: "Example response for request 'basic'",
  value: {
    pspReference: '8516178952380553',
    configurationDetails: {
      active: true,
      description: 'Unique description 123',
      eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
      notificationId: 28468,
      notifyURL: 'https://www.adyen.com/notification-handler',
      sslProtocol: 'TLSv13',
    },
  },
} as const

export const PostDeleteNotificationConfigurationsBasicExample = {
  summary: 'Delete a notification configuration',
  description: 'Deletes an existing notification subscription configuration',
  value: { notificationIds: [27891] },
} as const

export const PostDeleteNotificationConfigurationsBasic200Example = {
  summary: 'Delete a notification configuration',
  description: 'Example response of deleting a notification configuration',
  value: { pspReference: '8516480472498802' },
} as const

export const PostGetNotificationConfigurationBasicExample = {
  summary: 'Get a notification configuration',
  description: 'Returns the details of the configuration of a notification subscription',
  value: { notificationId: 21259 },
} as const

export const PostGetNotificationConfigurationBasic200Example = {
  summary: 'Get a notification configuration',
  description: 'Example response with a notification configuration',
  value: {
    pspReference: '8616480378704419',
    configurationDetails: {
      active: true,
      apiVersion: 5,
      description: 'test',
      eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
      notificationId: 50054,
      notifyURL: 'https://www.adyen.com/notification-handler',
      sslProtocol: 'TLSv13',
    },
  },
} as const

export const PostGetNotificationConfigurationListBasicExample = {
  summary: 'Get a list of configurations',
  description:
    'Returns the details of the configurations of all of the notification subscriptions in the platform of the executing user.',
  value: {},
} as const

export const PostGetNotificationConfigurationListBasic200Example = {
  summary: 'Get a list of configuration',
  description: 'Example response with a list of notification configurations for the executing user',
  value: {
    pspReference: '8516480437185726',
    configurations: [
      {
        active: true,
        description: 'Unique description 12223',
        eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
        notificationId: 27893,
        notifyURL: 'https://www.adyen.com/notification-handler',
        sslProtocol: 'TLSv13',
      },
      {
        active: true,
        description: 'just testing things',
        eventConfigs: [{ eventType: 'ACCOUNT_HOLDER_VERIFICATION', includeMode: 'INCLUDE' }],
        notificationId: 25032,
        notifyURL: 'https://www.adyen.com/notification-handler',
        sslProtocol: 'TLSv13',
      },
    ],
  },
} as const

export const PostTestNotificationConfigurationBasicExample = {
  summary: 'Test a notification configuration',
  description: 'Returns the test result for a notification subscription',
  value: { eventTypes: ['ACCOUNT_HOLDER_VERIFICATION'], notificationId: 25032 },
} as const

export const PostTestNotificationConfigurationBasic200Example = {
  summary: 'Test a notification configuration',
  description: 'Example response of a test notification configuration request',
  value: {
    pspReference: '8616480452462678',
    errorMessages: ['The server did not respond with HTTP 2XX'],
    eventTypes: ['ACCOUNT_HOLDER_VERIFICATION'],
    exchangeMessages: [
      { messageCode: 'Number', messageDescription: '1' },
      { messageCode: 'Title', messageDescription: 'Test 1: 8616480452462678' },
    ],
    notificationId: 25032,
    okMessages: ['...', 'ResponseTime_ms: 262', 'ResponseCode: 404'],
  },
} as const

export const PostUpdateNotificationConfigurationBasicExample = {
  summary: 'Update notification configurations',
  value: {
    configurationDetails: {
      active: false,
      description: 'Test notif config 756',
      eventConfigs: [
        { eventType: 'ACCOUNT_HOLDER_CREATED', includeMode: 'EXCLUDE' },
        { eventType: 'ACCOUNT_CREATED', includeMode: 'INCLUDE' },
      ],
      notificationId: 21259,
      notifyPassword: 'testPassword2',
      notifyURL: 'https://www.adyen.com/notification-handler',
      notifyUsername: 'testUserName2',
      sslProtocol: 'TLSv13',
    },
  },
} as const

export const PostUpdateNotificationConfigurationBasic200Example = {
  summary: "Example response for request 'basic'",
  value: {
    pspReference: '8516178952580574',
    configurationDetails: {
      active: false,
      description: 'Test notif config 756',
      eventConfigs: [
        { eventType: 'ACCOUNT_CREATED', includeMode: 'INCLUDE' },
        { eventType: 'ACCOUNT_HOLDER_CREATED', includeMode: 'EXCLUDE' },
      ],
      notificationId: 21259,
      notifyURL: 'https://www.adyen.com/notification-handler',
      sslProtocol: 'TLSv13',
    },
  },
} as const
