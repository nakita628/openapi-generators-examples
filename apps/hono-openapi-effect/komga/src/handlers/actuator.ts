import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const actuatorHandler = new Hono().get(
  '/actuator/info',
  describeRoute({
    description: 'Required role: **ADMIN**',
    operationId: 'getActuatorInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              Example: {
                value:
                  '{\n  "git": {\n    "branch": "master",\n    "commit": {\n      "id": "9be980d",\n      "time": "2025-03-12T03:40:38Z"\n    }\n  },\n  "build": {\n    "artifact": "komga",\n    "name": "komga",\n    "version": "1.21.2",\n    "group": "komga"\n  },\n  "java": {\n    "version": "23.0.2",\n    "vendor": {\n      "name": "Eclipse Adoptium",\n      "version": "Temurin-23.0.2+7"\n    },\n    "runtime": {\n      "name": "OpenJDK Runtime Environment",\n      "version": "23.0.2+7"\n    },\n    "jvm": {\n      "name": "OpenJDK 64-Bit Server VM",\n      "vendor": "Eclipse Adoptium",\n      "version": "23.0.2+7"\n    }\n  },\n  "os": {\n    "name": "Linux",\n    "version": "6.8.0-57-generic",\n    "arch": "amd64"\n  }\n}',
              },
            },
            schema: { additionalProperties: true },
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get server information',
    tags: ['Management'],
  }),
  (c) => { throw new Error('Not implemented') },
)
