export const MerakiApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'X-Cisco-Meraki-API-Key',
  in: 'header',
} as const

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'API Key',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'This API uses OAuth 2 with the authorization code grant flow. [More info](https://developer.cisco.com/meraki/api-v1/authorization/)',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://as.meraki.com/oauth/authorize',
      tokenUrl: 'https://as.meraki.com/oauth/token',
      scopes: {
        'camera:config:read': 'Cameras (MV)',
        'camera:config:write': 'Cameras (MV)',
        'camera:telemetry:read': 'Cameras (MV)',
        'camera:telemetry:write': 'Cameras (MV)',
        'dashboard:general:config:read':
          'Entire dashboard, excluding identity and access management',
        'dashboard:general:config:write':
          'Entire dashboard, excluding identity and access management',
        'dashboard:general:telemetry:read':
          'Entire dashboard, excluding identity and access management',
        'dashboard:general:telemetry:write':
          'Entire dashboard, excluding identity and access management',
        'dashboard:iam:config:read':
          'Dashboard related to identity and access management, including early access features',
        'dashboard:iam:config:write':
          'Dashboard related to identity and access management, including early access features',
        'dashboard:iam:telemetry:read':
          'Dashboard related to identity and access management, including early access features',
        'dashboard:iam:telemetry:write':
          'Dashboard related to identity and access management, including early access features',
        'dashboard:licensing:config:read': 'Licensing',
        'dashboard:licensing:config:write': 'Licensing',
        'dashboard:licensing:telemetry:read': 'Licensing',
        'dashboard:licensing:telemetry:write': 'Licensing',
        'iot:gateway:general:config:read': 'Sensor Connect (IoT Control)',
        'iot:gateway:general:config:write': 'Sensor Connect (IoT Control)',
        'iot:gateway:general:telemetry:read': 'Sensor Connect (IoT Control)',
        'iot:gateway:general:telemetry:write': 'Sensor Connect (IoT Control)',
        'iot:gateway:onboarding:config:read': 'Sensor Connect (IoT Onboarding)',
        'iot:gateway:onboarding:config:write': 'Sensor Connect (IoT Onboarding)',
        'policy:config:read':
          'Provides granular authorization over all global policy resources including policy objects, adaptive policy, and Organization Group Policy',
        'policy:config:write':
          'Provides granular authorization over all global policy resources including policy objects, adaptive policy, and Organization Group Policy',
        'policy:telemetry:read':
          'Provides granular authorization over all global policy resources including policy objects, adaptive policy, and Organization Group Policy',
        'policy:telemetry:write':
          'Provides granular authorization over all global policy resources including policy objects, adaptive policy, and Organization Group Policy',
        'sdwan:config:read': 'Secure SD-WAN (MX including MXIGZ)',
        'sdwan:config:write': 'Secure SD-WAN (MX including MXIGZ)',
        'sdwan:telemetry:read': 'Secure SD-WAN (MX including MXIGZ)',
        'sdwan:telemetry:write': 'Secure SD-WAN (MX including MXIGZ)',
        'sensor:config:read': 'Sensors (MT)',
        'sensor:config:write': 'Sensors (MT)',
        'sensor:telemetry:read': 'Sensors (MT)',
        'sensor:telemetry:write': 'Sensors (MT)',
        'sm:config:read': 'Endpoint Management (SM)',
        'sm:config:write': 'Endpoint Management (SM)',
        'sm:telemetry:read': 'Endpoint Management (SM)',
        'sm:telemetry:write': 'Endpoint Management (SM)',
        'switch:config:read': 'Switches (MS)',
        'switch:config:write': 'Switches (MS)',
        'switch:telemetry:read': 'Switches (MS)',
        'switch:telemetry:write': 'Switches (MS)',
        'wireless:config:read': 'Wireless (MR)',
        'wireless:config:write': 'Wireless (MR)',
        'wireless:telemetry:read': 'Wireless (MR)',
        'wireless:telemetry:write': 'Wireless (MR)',
      },
    },
  },
} as const
