import { Elysia, t } from 'elysia'
import { RoomsModel } from './model'

export const rooms = new Elysia()
  .get('/rooms', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomsModel.listZoomRoomsQuery,
    response: { 200: RoomsModel.listZoomRoomsResponse200 },
    detail: {
      tags: ['Rooms'],
      summary: 'List Zoom Rooms',
      description:
        'Zoom Rooms is a software-based room system that provides an integrated experience for audio conferencing, wireless screen sharing and video conferencing. Use this API to list all the existing [Zoom Rooms](https://support.zoom.us/hc/en-us/articles/207483343-Getting-Started-with-Zoom-Rooms) in a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listZoomRooms',
      security: [{ OAuth: [] }],
    },
  })
  .post('/rooms', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoomsModel.addARoomBody,
    response: { 201: RoomsModel.addARoomResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Add a Zoom Room',
      description:
        'Use this API to [add a Zoom Room](https://support.zoom.us/hc/en-us/articles/202822279-Add-Zoom-Rooms-on-Web-Portal) to a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'addARoom',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/account_profile', () => { throw new Error('Not implemented') }, {
    response: { 200: RoomsModel.getZRAccountProfileResponse200, 400: t.Void() },
    detail: {
      tags: ['Rooms Account'],
      summary: 'Get Zoom Room account profile',
      description:
        'Get details on the account profile of a Zoom Room. This information can only by accessed either by the Zoom Room Account Owner or a user with Zoom Rooms admin permission. To get information on an individual Room Profile, use [Get Zoom Room Profile API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/getzrprofile) instead.\n\n**Prerequisites:**<br>\n* Zoom account owner or Zoom Rooms admin permissions<br>\n\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRAccountProfile',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/account_profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoomsModel.updateZRAccProfileBody,
    response: { 204: RoomsModel.updateZRAccProfileResponse204, 400: t.Void() },
    detail: {
      tags: ['Rooms Account'],
      summary: 'Update Zoom Room account profile',
      description:
        'Update information on the account profile of a Zoom Room. This information can only by accessed either by the Zoom Room Account Owner or a user with Zoom Rooms admin permission. To update information on an individual Room Profile, use [Update Zoom Room Profile API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/updatezrprofile) instead.\n\n**Prerequisites:**<br>\n* Zoom account owner or Zoom Rooms admin permissions<br>\n\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRAccProfile',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/account_settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomsModel.getZRAccountSettingsQuery,
    response: { 200: RoomsModel.getZRAccountSettingsResponse200, 400: t.Void() },
    detail: {
      tags: ['Rooms Account'],
      summary: 'Get Zoom Room account settings',
      description:
        'Get details on Account Settings of a Zoom Room. With this API, you can view either the **Account Meeting Settings** or the **Alert Settings** (Client Alert Settings and Notfication Settings) of the Zoom Rooms account. By default, only **Account Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`<br><br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRAccountSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/account_settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RoomsModel.updateZoomRoomAccSettingsQuery,
    body: RoomsModel.updateZoomRoomAccSettingsBody,
    response: { 204: RoomsModel.updateZoomRoomAccSettingsResponse204, 400: t.Void() },
    detail: {
      tags: ['Rooms Account'],
      summary: 'Update Zoom Room account settings',
      description:
        'Update account settings applied for Zoom Rooms in a Zoom account. With this API, you can update either the **Account Meeting Settings** or the **Alert Settings** (Client Alert Settings and Notfication Settings) of the Zoom Rooms account by specifying the required setting type in the `setting_type` parameter. To update only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter and to update only **Account Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n\n  **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZoomRoomAccSettings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/digital_signage', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomsModel.listDigitalSignageContentQuery,
    response: { 200: RoomsModel.listDigitalSignageContentResponse200, 400: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'List digital signage contents',
      description:
        'List information about existing [Zoom Rooms digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage) content in a Zoom account.<br> You can also access this information by logging into your Zoom account in the Zoom web portal and visiting the [Digital Signage Content](https://zoom.us/digitalsignage#/) page listed under **Room Management**.\n\n**Prerequisites:**\n* Pro or a higher account with Zoom Rooms.\n* Existing content files or folder in [Digital Signage Content](https://zoom.us/digitalsignage#/) page.\n\n\n',
      operationId: 'listDigitalSignageContent',
    },
  })
  .patch('/rooms/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoomsModel.manageE911signageBody,
    response: { 202: RoomsModel.manageE911signageResponse202, 400: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Update E911 digital signage',
      description:
        'Display or hide E911 emergency alert text content from [Zoom Rooms digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage).\n\n**Scope:** `room:write:admin`\n\n**Prerequisites:**<br>\n* [Zoom Rooms](https://zoom.us/zoomrooms/software) 5.3.0 or higher\n* Zoom Rooms digital signage must be [enabled](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-Digital-Signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd)\n',
      operationId: 'manageE911signage',
    },
  })
  .get('/rooms/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoomsModel.listZRLocationsQuery,
    response: { 200: RoomsModel.listZRLocationsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'List Zoom Room locations',
      description:
        'A Zoom account owner or a Zoom Room administrator can establish a [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to help manage Zoom Rooms that are spread among a variety of locations. Use this API to list the different location types used for Zoom Rooms in an account.<br><br>\n**Prerequisites:**\n* Account owner or admin permissions.\n* Zoom Rooms Version 4.0 or higher<br><br>\n**Scopes:** `room:read:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listZRLocations',
      security: [{ OAuth: [] }],
    },
  })
  .post('/rooms/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoomsModel.addAZRLocationBody,
    response: { 200: RoomsModel.addAZRLocationResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Add a location',
      description:
        'Add a location to the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) of Zoom Rooms in an account.\n\n**Prerequisites:**\n* Account owner or admin permissions.\n* Zoom Rooms Version 4.0 or higher<br><br>\n**Scopes:** `room:write:admin`<br> \n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'addAZRLocation',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/locations/structure', () => { throw new Error('Not implemented') }, {
    response: { 200: RoomsModel.getZRLocationStructureResponse200, 400: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Get Zoom Room location structure',
      description:
        'Get the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) applied on the Zoom Rooms in an account.<br><br>\n**Prerequisites:**<br>\n* Zoom Rooms version 4.0 or higher\n* Account owner or admin permissions<br>\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getZRLocationStructure',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/locations/structure', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoomsModel.updateZoomRoomsLocationStructureBody,
    response: {
      204: RoomsModel.updateZoomRoomsLocationStructureResponse204,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Update Zoom Rooms location structure',
      description:
        'Update the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) applied on the Zoom Rooms in an account.<br><br>\n**Prerequisites:**<br>\n* Zoom Rooms version 4.0 or higher\n* Account owner or admin permissions<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZoomRoomsLocationStructure',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/locations/:locationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.getZRLocationProfileParams,
    response: { 200: RoomsModel.getZRLocationProfileResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Get Zoom Room location profile',
      description:
        'Each location type of the [Zoom Rooms location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) has a profile page that includes information such as name of the location, address, support email, etc. Use this API to retrieve information about a specific Zoom Rooms location type such as information about the city where the Zoom Rooms is located.\n\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:read:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRLocationProfile',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/locations/:locationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.updateZRLocationProfileParams,
    body: RoomsModel.updateZRLocationProfileBody,
    response: { 200: RoomsModel.updateZRLocationProfileResponse200 },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Update Zoom Room location profile',
      description:
        'Each location type of the [Zoom Rooms location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) has a profile page that includes information such as name of the location, address, support email, etc. Use this API to update information about a specific Zoom Rooms location type such as information about the city where the Zoom Rooms is located.\n\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br> \n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRLocationProfile',
      security: [{ OAuth: [] }],
    },
  })
  .put('/rooms/locations/:locationId/location', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.changeParentLocationParams,
    body: RoomsModel.changeParentLocationBody,
    response: { 204: RoomsModel.changeParentLocationResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Change the assigned parent location',
      description:
        'An account owner of a Zoom account can establish a [Zoom Rooms Location Hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to better organize Zoom Rooms spread accross various location. The location can be structured in a hierarchy with Country being the top-level location, followed by city, campus, building, and floor. The location in the lower level in the hierarchy is considered as a child of the location that is a level above in the hierarchy. Use this API to change the parent location of a child location. <br><br> For instance, if the location hierarchy is structured in a way where there are two campuses (Campus 1, and Campus 2) in a City and Campus 1 consists of a building named Building 1 with a floor where Zoom Rooms are located, and you would like to rearrange the structure so that Building 1 along with its child locations (floor and Zoom Rooms) are relocated directly under Campus 2 instead of Campus 1, you must provide the location ID of Building 1 in the path parameter of this request and the location ID of Campus 2 as the value of `parent_location_id` in the  request body.<br><br>\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br><br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'changeParentLocation',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/locations/:locationId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.getZRLocationSettingsParams,
    query: RoomsModel.getZRLocationSettingsQuery,
    response: { 200: RoomsModel.getZRLocationSettingsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Get location settings',
      description:
        'Get information on meeting or alert settings applied to Zoom Rooms located in a specific location. By default, only **Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRLocationSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/locations/:locationId/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.updateZRLocationSettingsParams,
    query: RoomsModel.updateZRLocationSettingsQuery,
    body: RoomsModel.updateZRLocationSettingsBody,
    response: { 204: RoomsModel.updateZRLocationSettingsResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms Location'],
      summary: 'Update location settings',
      description:
        'Update information on either meeting or alert settings applied to Zoom Rooms located in a specific location. To update **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter. Similarly, to update **Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRLocationSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/:roomId/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.checkInRoomsParams,
    body: RoomsModel.checkInRoomsBody,
    response: { 202: RoomsModel.checkInRoomsResponse202, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Check-in or check-out of a Zoom Room',
      description:
        'The Zoom Rooms check-in feature helps maximize your room utilization. Use this API to either **check in** and confirm that you are utilizing the room reservation or to **check out** of the room so that the room gets released from the scheduled meeting and will be made available for others to use. Learn more from the [Using the Zoom Rooms check-in feature](https://support.zoom.us/hc/en-us/articles/360001147163-Using-the-Zoom-Rooms-check-in-feature) guide. \n\n**Prerequisites:**\n* [Zoom Rooms](https://support.zoom.us/hc/en-us/articles/207483343-Getting-started-with-Zoom-Rooms#:~:text=Zoom%20Rooms%20is%20a%20software,or%20from%20their%20mobile%20device) must have been set up for use for the account and must be online. \n* You must have access to the Calendar Integration APIs (either Microsoft Exchange or Google Calendar APIs) to get calendar information associated with the Room.\n\n**Scope:** `room:write:admin`',
      operationId: 'checkInRooms',
    },
  })
  .get('/rooms/:roomId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.getZRProfileParams,
    response: { 200: RoomsModel.getZRProfileResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Zoom Room profile',
      description:
        '\nZoom Rooms is a software-based room system that provides an integrated experience for audio conferencing, wireless screen sharing and video conferencing. Use this API to get detailed information on a specific Zoom Room in a Zoom account.\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRProfile',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/rooms/:roomId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.deleteAZoomRoomParams,
    response: { 204: RoomsModel.deleteAZoomRoomResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Delete a Zoom Room',
      description:
        '[Remove](https://support.zoom.us/hc/en-us/articles/360033432032-Zoom-Room-Device-Profiles#h_e55b2092-c418-4b02-819f-44de51448900) a specific Zoom Room profile from a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteAZoomRoom',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/:roomId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.updateRoomProfileParams,
    body: RoomsModel.updateRoomProfileBody,
    response: { 204: RoomsModel.updateRoomProfileResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Update a Zoom Room profile',
      description:
        'Update basic information on a specific Zoom Room in a Zoom account.<br>\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateRoomProfile',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/:roomId/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.listZRDevicesParams,
    response: { 200: RoomsModel.listZRDevicesResponse200, 400: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'List Zoom Room devices',
      description:
        'List information about the devices that are being used for a specific [Zoom Room](https://support.zoom.us/hc/en-us/articles/207483343-Getting-Started-with-Zoom-Rooms) in an account.\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n* Account owner or admin permissions.\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listZRDevices',
      security: [{ OAuth: [] }],
    },
  })
  .put('/rooms/:roomId/devices/:deviceId/app_version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.changeZoomRoomsAppVersionParams,
    body: RoomsModel.changeZoomRoomsAppVersionBody,
    response: { 204: RoomsModel.changeZoomRoomsAppVersionResponse204, 400: t.Void() },
    detail: {
      tags: ['Rooms Devices'],
      summary: "Change Zoom Rooms' app version",
      description:
        '[Upgrade](https://support.zoom.us/hc/en-us/articles/204675449-Upgrade-or-Downgrade-Zoom-Rooms-Software#h_1751c48a-644e-4a60-b96a-31ec77c616e6) or [downgrade](https://support.zoom.us/hc/en-us/articles/204675449-Upgrade-or-Downgrade-Zoom-Rooms-Software#h_d97349d6-9253-484c-af80-350475026524) the version of Zoom Rooms App installed in your Mac or Windows device.\n\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Rooms.\n* Zoom Rooms software must be installed either on a Mac or a Windows device. This API does not support other devices.',
      operationId: 'changeZoomRoomsAppVersion',
    },
  })
  .put('/rooms/:roomId/location', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.changeZRLocationParams,
    body: RoomsModel.changeZRLocationBody,
    response: { 204: RoomsModel.changeZRLocationResponse204, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: "Change a Zoom Room's location",
      description:
        'An account owner of a Zoom account can establish a [Zoom Rooms Location Hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to better organize Zoom Rooms spread accress various location. The location can be structured in a hierarchy with Country being the top-level location, followed by city, campus, building, and floor. Use this API to assign a new location for a Zoom Room. Note that the Zoom Room can be assigned only to the lowest level location available in the hierarchy.\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'changeZRLocation',
      security: [{ OAuth: [] }],
    },
  })
  .get('/rooms/:roomId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.getZRSettingsParams,
    query: RoomsModel.getZRSettingsQuery,
    response: { 200: RoomsModel.getZRSettingsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Zoom Room settings',
      description:
        'Get information on meeting or alert settings applied to a specific Zoom Room. By default, only **Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br> ',
      operationId: 'getZRSettings',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/rooms/:roomId/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RoomsModel.updateZRSettingsParams,
    query: RoomsModel.updateZRSettingsQuery,
    body: RoomsModel.updateZRSettingsBody,
    response: { 204: RoomsModel.updateZRSettingsResponse204, 400: t.Void() },
    detail: {
      tags: ['Rooms'],
      summary: 'Update Zoom Room settings',
      description:
        'Update either meeting or alert settings applied to a specific Zoom Room. To update **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter. To update **Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRSettings',
      security: [{ OAuth: [] }],
    },
  })
