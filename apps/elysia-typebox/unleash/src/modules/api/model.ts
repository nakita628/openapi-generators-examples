import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getProjectsQuery: t.Object({
    archived: t.Optional(t.Boolean()),
    view: t.Optional(t.Literal('core')),
  }),
  getProjectsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectParams: t.Object({ projectId: t.String() }),
  updateProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectParams: t.Object({ projectId: t.String() }),
  deleteProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectEnterpriseSettingsParams: t.Object({ projectId: t.String() }),
  updateProjectEnterpriseSettingsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectEnterpriseSettingsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectEnterpriseSettingsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectEnterpriseSettingsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateProjectEnterpriseSettingsResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveProjectParams: t.Object({ projectId: t.String() }),
  archiveProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveProjectParams: t.Object({ projectId: t.String() }),
  reviveProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectAccessParams: t.Object({ projectId: t.String() }),
  getProjectAccessResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectAccessResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setProjectAccessParams: t.Object({ projectId: t.String() }),
  setProjectAccessResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setProjectAccessResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addAccessToProjectParams: t.Object({ projectId: t.String() }),
  addAccessToProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addAccessToProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addAccessToProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addAccessToProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addAccessToProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getRoleProjectAccessParams: t.Object({ roleId: t.String() }),
  getRoleProjectAccessResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getRoleProjectAccessResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setRolesForUserParams: t.Object({ projectId: t.String(), userId: t.String() }),
  setRolesForUserResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setRolesForUserResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setRolesForUserResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeUserAccessParams: t.Object({ projectId: t.String(), userId: t.String() }),
  removeUserAccessResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeUserAccessResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeUserAccessResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setRolesForGroupParams: t.Object({ projectId: t.String(), groupId: t.String() }),
  setRolesForGroupResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setRolesForGroupResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setRolesForGroupResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeGroupAccessParams: t.Object({ projectId: t.String(), groupId: t.String() }),
  removeGroupAccessResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeGroupAccessResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeGroupAccessResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeProjectParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  changeProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTrafficDataUsageForPeriodQuery: t.Object({
    grouping: t.UnionEnum(['daily', 'monthly'], { example: 'daily', default: undefined }),
    from: t.Date({ example: '2024-01-01' }),
    to: t.Date({ example: '2024-01-31' }),
  }),
  getConnectionsForPeriodQuery: t.Object({
    grouping: t.UnionEnum(['daily', 'monthly'], { example: 'daily', default: undefined }),
    from: t.Date({ example: '2024-01-01' }),
    to: t.Date({ example: '2024-01-31' }),
  }),
  getRequestsForPeriodQuery: t.Object({
    grouping: t.UnionEnum(['daily', 'monthly'], { example: 'daily', default: undefined }),
    from: t.Date({ example: '2024-01-01' }),
    to: t.Date({ example: '2024-01-31' }),
  }),
  getLifecycleTrendsQuery: t.Object({
    projects: t.Optional(t.String({ example: 'project1,project2,project3' })),
  }),
  getInstanceInsightsQuery: t.Object({
    from: t.Optional(t.String({ example: '2024-01-01' })),
    to: t.Optional(t.String({ example: '2024-01-31' })),
  }),
  subscribeEmailSubscriptionParams: t.Object({ subscription: t.String() }),
  subscribeEmailSubscriptionResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  subscribeEmailSubscriptionResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  unsubscribeEmailSubscriptionParams: t.Object({ subscription: t.String() }),
  unsubscribeEmailSubscriptionResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  unsubscribeEmailSubscriptionResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  edgeInstanceHeartbeatResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateFeatureResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateFeatureResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateFeatureResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listTagsParams: t.Object({ featureName: t.String() }),
  listTagsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listTagsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listTagsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagsParams: t.Object({ featureName: t.String() }),
  updateTagsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagParams: t.Object({ featureName: t.String() }),
  addTagResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeTagParams: t.Object({ featureName: t.String(), type: t.String(), value: t.String() }),
  removeTagResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeTagResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeTagResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllFeatureTypesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureTypeLifetimeParams: t.Object({ id: t.String() }),
  updateFeatureTypeLifetimeResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureTypeLifetimeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureTypeLifetimeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureTypeLifetimeResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureTypeLifetimeResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureTypeLifetimeResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureParams: t.Object({ featureName: t.String() }),
  deleteFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveFeatureParams: t.Object({ featureName: t.String() }),
  reviveFeatureResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllStrategiesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createStrategyResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createStrategyResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getStrategyParams: t.Object({ strategyName: t.String() }),
  getStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateStrategyParams: t.Object({ strategyName: t.String() }),
  updateStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateStrategyResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeStrategyParams: t.Object({ strategyName: t.String() }),
  removeStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deprecateStrategyParams: t.Object({ strategyName: t.String() }),
  deprecateStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deprecateStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deprecateStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reactivateStrategyParams: t.Object({ strategyName: t.String() }),
  reactivateStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reactivateStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reactivateStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEventsQuery: t.Object({ project: t.Optional(t.String()) }),
  getEventsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEventsForToggleParams: t.Object({ featureName: t.String() }),
  getEventsForToggleResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEventCreatorsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEventCreatorsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEventCreatorsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPlaygroundResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPlaygroundResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAdvancedPlaygroundResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAdvancedPlaygroundResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  evaluateFeatureParams: t.Object({ featureName: t.String() }),
  evaluateFeatureResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  evaluateFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  evaluateFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getApplicationParams: t.Object({ appName: t.String() }),
  getApplicationResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createApplicationParams: t.Object({ appName: t.String() }),
  createApplicationResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createApplicationResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createApplicationResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteApplicationParams: t.Object({ appName: t.String() }),
  deleteApplicationResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteApplicationResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteApplicationResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getApplicationsQuery: t.Object({
    query: t.Optional(t.String({ example: 'first_app' })),
    offset: t.Optional(t.String({ example: '50' })),
    limit: t.Optional(t.String({ example: '50' })),
    sortBy: t.Optional(t.String({ example: 'type' })),
    sortOrder: t.Optional(t.String({ example: 'desc' })),
  }),
  getApplicationOverviewParams: t.Object({ appName: t.String() }),
  getApplicationOverviewResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getApplicationEnvironmentInstancesParams: t.Object({
    appName: t.String(),
    environment: t.String(),
  }),
  getApplicationEnvironmentInstancesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getOutdatedSdksResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getRawFeatureMetricsParams: t.Object({ name: t.String() }),
  getRawFeatureMetricsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getRawFeatureMetricsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getRawFeatureMetricsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureUsageSummaryParams: t.Object({ name: t.String() }),
  getFeatureUsageSummaryResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureUsageSummaryResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureUsageSummaryResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getMeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProfileResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProfileResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUserRolesQuery: t.Object({ projectId: t.Optional(t.String()) }),
  getUserRolesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUserRolesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPatsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPatsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPatsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createPatResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createPatResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createPatResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deletePatParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deletePatResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deletePatResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deletePatResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getContextFieldsQuery: t.Object({ include: t.Optional(t.String({ example: 'project' })) }),
  getContextFieldParams: t.Object({ contextField: t.String() }),
  updateContextFieldParams: t.Object({ contextField: t.String() }),
  deleteContextFieldParams: t.Object({ contextField: t.String() }),
  getStrategiesByContextFieldParams: t.Object({ contextField: t.String() }),
  getStrategiesByContextFieldResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateContextFieldLegalValueParams: t.Object({ contextField: t.String() }),
  deleteContextFieldLegalValueParams: t.Object({
    contextField: t.String(),
    legalValue: t.String(),
  }),
  exportFeaturesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateImportResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  importTogglesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagsByTypeParams: t.Object({ type: t.String() }),
  getTagsByTypeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagsByTypeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagParams: t.Object({ type: t.String(), value: t.String() }),
  getTagResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteTagParams: t.Object({ type: t.String(), value: t.String() }),
  renameTagParams: t.Object({ type: t.String(), value: t.String() }),
  renameTagResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  renameTagResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  renameTagResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  renameTagResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  renameTagResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagTypesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagTypesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagTypeResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagTypeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagTypeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagTypeResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createTagTypeResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTagTypeResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTagTypeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTagTypeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTagTypeResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateTagTypeResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagTypeParams: t.Object({ name: t.String() }),
  getTagTypeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagTypeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagTypeParams: t.Object({ name: t.String() }),
  updateTagTypeResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagTypeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagTypeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagTypeResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateTagTypeResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteTagTypeParams: t.Object({ name: t.String() }),
  deleteTagTypeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteTagTypeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagValuesWithUsageParams: t.Object({ name: t.String() }),
  getTagValuesWithUsageQuery: t.Object({
    limit: t.Optional(t.String({ example: '50' })),
    offset: t.Optional(t.String({ example: '50' })),
  }),
  getTagValuesWithUsageResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagValuesWithUsageResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getTagValuesWithUsageResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAddonsQuery: t.Object({ project: t.Optional(t.String()) }),
  getAddonsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAddonParams: t.Object({ id: t.String() }),
  getAddonResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonParams: t.Object({ id: t.String() }),
  updateAddonResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteAddonParams: t.Object({ id: t.String() }),
  deleteAddonResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteAddonResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteAddonResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getIntegrationEventsParams: t.Object({ id: t.String() }),
  getIntegrationEventsQuery: t.Object({
    limit: t.Optional(t.String({ example: '50' })),
    offset: t.Optional(t.String({ example: '50' })),
  }),
  getIntegrationEventsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getIntegrationEventsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getIntegrationEventsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllApiTokensQuery: t.Object({
    appName: t.Optional(t.String({ pattern: '^IS:.+$', example: 'IS:my-application-name' })),
  }),
  getAllApiTokensResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllApiTokensResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllApiTokensResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createApiTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createApiTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createApiTokenResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getApiTokensByNameParams: t.Object({ token: t.String() }),
  getApiTokensByNameResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getApiTokensByNameResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateApiTokenParams: t.Object({ token: t.String() }),
  updateApiTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateApiTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateApiTokenResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteApiTokenParams: t.Object({ token: t.String() }),
  deleteApiTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteApiTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteInactiveUsersResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteInactiveUsersResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteInactiveUsersResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkDeleteInactiveUsersResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkDeleteInactiveUsersResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkDeleteInactiveUsersResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateUserPasswordResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateUserPasswordResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateUserPasswordResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeUserPasswordParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  changeUserPasswordResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeUserPasswordResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  changeUserPasswordResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  resetUserPasswordResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  resetUserPasswordResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  resetUserPasswordResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  resetUserPasswordResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUsersResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUsersResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createUserResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createUserResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createUserResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  searchUsersQuery: t.Object({ q: t.Optional(t.String()) }),
  searchUsersResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getBaseUsersAndGroupsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAdminCountResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAdminCountResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUserResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUserResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getUserResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateUserResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateUserResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateUserResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateUserResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteUserParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteUserResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteUserResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteUserResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteScimUsersResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteScimUsersResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeedbackResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeedbackResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeedbackResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeedbackParams: t.Object({ id: t.String() }),
  updateFeedbackResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeedbackResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeedbackResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectOverviewParams: t.Object({ projectId: t.String() }),
  getProjectOverviewResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectOverviewResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectOverviewResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectDoraParams: t.Object({ projectId: t.String() }),
  getProjectDoraResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectDoraResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectDoraResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectApplicationsParams: t.Object({ projectId: t.String() }),
  getProjectApplicationsQuery: t.Object({
    query: t.Optional(t.String({ example: 'first_app' })),
    offset: t.Optional(t.String({ example: '50' })),
    limit: t.Optional(t.String({ example: '50' })),
    sortBy: t.Optional(t.String({ example: 'type' })),
    sortOrder: t.Optional(t.String({ example: 'desc' })),
  }),
  getProjectApplicationsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectApplicationsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectApplicationsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectFlagCreatorsParams: t.Object({ projectId: t.String() }),
  getProjectFlagCreatorsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectFlagCreatorsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectFlagCreatorsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getOutdatedProjectSdksParams: t.Object({ projectId: t.String() }),
  getOutdatedProjectSdksResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureEnvironmentParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  getFeatureEnvironmentResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureEnvironmentResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureEnvironmentResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOffParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  toggleFeatureEnvironmentOffResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOffResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOffResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOffResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOnParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  toggleFeatureEnvironmentOnResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOnResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOnResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleFeatureEnvironmentOnResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOnParams: t.Object({
    projectId: t.String(),
    environment: t.String(),
  }),
  bulkToggleFeaturesEnvironmentOnResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOnResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOnResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOnResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOnResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOnResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOffParams: t.Object({
    projectId: t.String(),
    environment: t.String(),
  }),
  bulkToggleFeaturesEnvironmentOffResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOffResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOffResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOffResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOffResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  bulkToggleFeaturesEnvironmentOffResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureStrategiesParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  getFeatureStrategiesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureStrategiesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureStrategiesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFeatureStrategyParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  addFeatureStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFeatureStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFeatureStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureStrategyParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
    strategyId: t.String(),
  }),
  getFeatureStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategyParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
    strategyId: t.String(),
  }),
  updateFeatureStrategyResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategyResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureStrategyParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
    strategyId: t.String(),
  }),
  deleteFeatureStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureStrategyParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
    strategyId: t.String(),
  }),
  patchFeatureStrategyResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureStrategyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureStrategyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureStrategyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureStrategyResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setStrategySortOrderParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  setStrategySortOrderResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setStrategySortOrderResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  setStrategySortOrderResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeaturesParams: t.Object({ projectId: t.String() }),
  getFeaturesQuery: t.Object({ view: t.Optional(t.Literal('core')) }),
  getFeaturesResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureParams: t.Object({ projectId: t.String() }),
  createFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  cloneFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  cloneFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  cloneFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  cloneFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  cloneFeatureResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  getFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  updateFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  archiveFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  patchFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchFeatureResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  staleFeaturesParams: t.Object({ projectId: t.String() }),
  staleFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  staleFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  staleFeaturesResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagToFeaturesParams: t.Object({ projectId: t.String() }),
  addTagToFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagToFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagToFeaturesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addTagToFeaturesResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFeatureDependencyParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  addFeatureDependencyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFeatureDependencyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFeatureDependencyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureDependenciesParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  deleteFeatureDependenciesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureDependenciesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureDependenciesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureDependencyParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    parent: t.String(),
  }),
  deleteFeatureDependencyResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureDependencyResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureDependencyResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listParentOptionsParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  listParentOptionsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listParentOptionsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listParentOptionsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listParentVariantOptionsParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  listParentVariantOptionsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listParentVariantOptionsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  listParentVariantOptionsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  checkDependenciesExistParams: t.Object({ projectId: t.String() }),
  checkDependenciesExistResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  checkDependenciesExistResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addEnvironmentToProjectParams: t.Object({ projectId: t.String() }),
  addEnvironmentToProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addEnvironmentToProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addEnvironmentToProjectResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeEnvironmentFromProjectParams: t.Object({ projectId: t.String(), environment: t.String() }),
  removeEnvironmentFromProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeEnvironmentFromProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeEnvironmentFromProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addDefaultStrategyToProjectEnvironmentParams: t.Object({
    projectId: t.String(),
    environment: t.String(),
  }),
  addDefaultStrategyToProjectEnvironmentResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectHealthReportParams: t.Object({ projectId: t.String() }),
  getProjectHealthReportResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectHealthReportResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectHealthReportResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEnvironmentFeatureVariantsParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  getEnvironmentFeatureVariantsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEnvironmentFeatureVariantsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEnvironmentFeatureVariantsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  overwriteEnvironmentFeatureVariantsParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  overwriteEnvironmentFeatureVariantsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  overwriteEnvironmentFeatureVariantsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  overwriteEnvironmentFeatureVariantsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchEnvironmentsFeatureVariantsParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    environment: t.String(),
  }),
  patchEnvironmentsFeatureVariantsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchEnvironmentsFeatureVariantsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchEnvironmentsFeatureVariantsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  patchEnvironmentsFeatureVariantsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  overwriteFeatureVariantsOnEnvironmentsParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
  }),
  overwriteFeatureVariantsOnEnvironmentsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  overwriteFeatureVariantsOnEnvironmentsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  overwriteFeatureVariantsOnEnvironmentsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectApiTokensParams: t.Object({ projectId: t.String() }),
  getProjectApiTokensResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectApiTokensResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectApiTokensResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectApiTokenParams: t.Object({ projectId: t.String() }),
  createProjectApiTokenResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectApiTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectApiTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createProjectApiTokenResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectApiTokenParams: t.Object({ projectId: t.String(), token: t.String() }),
  deleteProjectApiTokenResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectApiTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectApiTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteProjectApiTokenResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeaturesParams: t.Object({ projectId: t.String() }),
  deleteFeaturesResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveFeaturesParams: t.Object({ projectId: t.String() }),
  reviveFeaturesResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  reviveFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateArchiveFeaturesParams: t.Object({ projectId: t.String() }),
  validateArchiveFeaturesResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateArchiveFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateArchiveFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateArchiveFeaturesResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeaturesParams: t.Object({ projectId: t.String() }),
  archiveFeaturesResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  archiveFeaturesResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectInsightsParams: t.Object({ projectId: t.String() }),
  getProjectInsightsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectInsightsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectInsightsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectStatusParams: t.Object({ projectId: t.String() }),
  getProjectStatusResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectStatusResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectStatusResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureLifecycleParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  getFeatureLifecycleResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureLifecycleResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureLifecycleResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  completeParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  completeResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  completeResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  completeResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  uncompleteParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  uncompleteResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  uncompleteResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  uncompleteResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureLinkParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  createFeatureLinkResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureLinkResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureLinkResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createFeatureLinkResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureLinkParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    linkId: t.String(),
  }),
  updateFeatureLinkResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureLinkResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureLinkResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureLinkResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureLinkResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureLinkParams: t.Object({
    projectId: t.String(),
    featureName: t.String(),
    linkId: t.String(),
  }),
  deleteFeatureLinkResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureLinkResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  deleteFeatureLinkResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getContextFieldsForProjectParams: t.Object({ projectId: t.String() }),
  getContextFieldsForProjectQuery: t.Object({
    include: t.Optional(t.String({ example: 'project' })),
  }),
  createContextFieldForProjectParams: t.Object({ projectId: t.String() }),
  getContextFieldForProjectParams: t.Object({ projectId: t.String(), contextField: t.String() }),
  updateContextFieldForProjectParams: t.Object({ projectId: t.String(), contextField: t.String() }),
  deleteContextFieldForProjectParams: t.Object({ projectId: t.String(), contextField: t.String() }),
  getStrategiesByContextFieldForProjectParams: t.Object({
    projectId: t.String(),
    contextField: t.String(),
  }),
  getStrategiesByContextFieldForProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateContextFieldLegalValueForProjectParams: t.Object({
    projectId: t.String(),
    contextField: t.String(),
  }),
  deleteContextFieldLegalValueForProjectParams: t.Object({
    projectId: t.String(),
    contextField: t.String(),
    legalValue: t.String(),
  }),
  validateContextFieldNameForProjectParams: t.Object({ projectId: t.String() }),
  getAddonsForProjectParams: t.Object({ projectId: t.String() }),
  getAddonsForProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAddonsForProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAddonsForProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonForProjectParams: t.Object({ projectId: t.String() }),
  createAddonForProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonForProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonForProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonForProjectResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createAddonForProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonForProjectParams: t.Object({ projectId: t.String(), id: t.String() }),
  updateAddonForProjectResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonForProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonForProjectResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonForProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonForProjectResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateAddonForProjectResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureLifecycleStageCountResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureLifecycleStageCountResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFeatureLifecycleStageCountResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPersonalDashboardResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPersonalDashboardResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPersonalDashboardResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPersonalDashboardProjectDetailsParams: t.Object({ projectId: t.String() }),
  getPersonalDashboardProjectDetailsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPersonalDashboardProjectDetailsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPersonalDashboardProjectDetailsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllEnvironmentsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getAllEnvironmentsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEnvironmentParams: t.Object({ name: t.String() }),
  getEnvironmentResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEnvironmentResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getEnvironmentResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectEnvironmentsParams: t.Object({ projectId: t.String() }),
  getProjectEnvironmentsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectEnvironmentsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getProjectEnvironmentsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSortOrderResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSortOrderResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSortOrderResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleEnvironmentOnParams: t.Object({ name: t.String() }),
  toggleEnvironmentOnResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleEnvironmentOnResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleEnvironmentOnResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleEnvironmentOffParams: t.Object({ name: t.String() }),
  toggleEnvironmentOffResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleEnvironmentOffResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleEnvironmentOffResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSplashSettingsParams: t.Object({ id: t.String() }),
  updateSplashSettingsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSplashSettingsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSplashSettingsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSplashSettingsResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateConstraintResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateConstraintResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateConstraintResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateConstraintResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createPublicSignupTokenResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createPublicSignupTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createPublicSignupTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPublicSignupTokenParams: t.Object({ token: t.String() }),
  getPublicSignupTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getPublicSignupTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updatePublicSignupTokenParams: t.Object({ token: t.String() }),
  updatePublicSignupTokenResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updatePublicSignupTokenResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updatePublicSignupTokenResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFavoriteFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  addFavoriteFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFavoriteFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeFavoriteFeatureParams: t.Object({ projectId: t.String(), featureName: t.String() }),
  removeFavoriteFeatureResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeFavoriteFeatureResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFavoriteProjectParams: t.Object({ projectId: t.String() }),
  addFavoriteProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  addFavoriteProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeFavoriteProjectParams: t.Object({ projectId: t.String() }),
  removeFavoriteProjectResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeFavoriteProjectResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateSegmentResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateSegmentResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateSegmentResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  validateSegmentResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getSegmentsByStrategyIdParams: t.Object({ strategyId: t.String() }),
  updateFeatureStrategySegmentsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategySegmentsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategySegmentsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateFeatureStrategySegmentsResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getStrategiesBySegmentIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSegmentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSegmentResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSegmentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateSegmentResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSegmentResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSegmentResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSegmentResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  updateSegmentResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeSegmentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  removeSegmentResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeSegmentResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  removeSegmentResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createSegmentResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createSegmentResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createSegmentResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createSegmentResponse409: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NameExistsError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'There is already a feature called "my-awesome-feature".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  createSegmentResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getMaintenanceResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getMaintenanceResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleMaintenanceResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleMaintenanceResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  toggleMaintenanceResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  searchFeaturesQuery: t.Object({
    query: t.Optional(t.String({ example: 'feature_a' })),
    project: t.Optional(
      t.String({
        pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'IS:default',
      }),
    ),
    state: t.Optional(
      t.String({
        pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'IS:active',
      }),
    ),
    lifecycle: t.Optional(
      t.String({
        pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'IS:initial',
      }),
    ),
    type: t.Optional(
      t.String({
        pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'IS:release',
      }),
    ),
    createdBy: t.Optional(
      t.String({
        pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'IS:1',
      }),
    ),
    tag: t.Optional(
      t.String({
        pattern:
          '^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\\s*[^:,]+:.+?)*$',
        example: 'INCLUDE:simple:my_tag',
      }),
    ),
    segment: t.Optional(
      t.String({
        pattern:
          '^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'INCLUDE:pro-users',
      }),
    ),
    status: t.Optional(t.Array(t.String({ example: 'production:enabled' }))),
    offset: t.Optional(t.String({ example: '50' })),
    limit: t.Optional(t.String({ example: '50' })),
    sortBy: t.Optional(t.String({ example: 'type' })),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    favoritesFirst: t.Optional(t.String({ example: 'true' })),
    archived: t.Optional(t.String({ pattern: '^IS:(true|false)$', example: 'IS:true' })),
    favorite: t.Optional(
      t.String({ pattern: '^(IS|IS_ANY_OF):(true|false)(,(true|false))*$', example: 'IS:true' }),
    ),
    createdAt: t.Optional(
      t.String({
        pattern: '^(IS_BEFORE|IS_ON_OR_AFTER):\\d{4}-\\d{2}-\\d{2}$',
        example: 'IS_ON_OR_AFTER:2023-01-28',
      }),
    ),
    lastSeenAt: t.Optional(
      t.String({
        pattern: '^(IS_BEFORE|IS_ON_OR_AFTER):\\d{4}-\\d{2}-\\d{2}$',
        example: 'IS_ON_OR_AFTER:2023-01-28',
      }),
    ),
  }),
  searchFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  searchFeaturesResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  searchFeaturesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  searchEventsQuery: t.Object({
    query: t.Optional(t.String({ example: 'admin@example.com' })),
    id: t.Optional(t.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$', example: 'IS:123' })),
    groupId: t.Optional(
      t.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$', example: 'IS:123' }),
    ),
    feature: t.Optional(
      t.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$', example: 'IS:myfeature' }),
    ),
    project: t.Optional(
      t.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$', example: 'IS:default' }),
    ),
    type: t.Optional(
      t.String({
        pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
        example: 'IS:change-added',
      }),
    ),
    createdBy: t.Optional(
      t.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$', example: 'IS:2' }),
    ),
    from: t.Optional(
      t.String({ pattern: '^(IS):\\d{4}-\\d{2}-\\d{2}$', example: 'IS:2024-01-01' }),
    ),
    to: t.Optional(t.String({ pattern: '^(IS):\\d{4}-\\d{2}-\\d{2}$', example: 'IS:2024-01-31' })),
    offset: t.Optional(t.String({ example: '50', default: '0' })),
    limit: t.Optional(t.String({ example: '50', default: '50' })),
    environment: t.Optional(
      t.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$', example: 'IS:production' }),
    ),
  }),
  getFlagCreatorsQuery: t.Object({
    q: t.Optional(t.String({ example: 'ali' })),
    offset: t.Optional(t.String({ example: '50' })),
    limit: t.Optional(t.String({ example: '50' })),
  }),
  getFlagCreatorsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFlagCreatorsResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  uiObservabilityResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  uiObservabilityResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getClientFeatureParams: t.Object({ featureName: t.String() }),
  registerClientMetricsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  clientBulkMetricsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  clientBulkMetricsResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  clientBulkMetricsResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFrontendFeaturesResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFrontendFeaturesResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFrontendApiFeaturesWithPostResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getFrontendApiFeaturesWithPostResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  registerFrontendMetricsResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  registerFrontendMetricsResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  registerFrontendMetricsResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  registerFrontendClientResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  registerFrontendClientResponse401: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AuthenticationRequired', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  registerFrontendClientResponse404: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NotFoundError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Could not find the addon with ID "12345".',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
