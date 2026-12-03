import { Hono } from 'hono'
import {
  getV1CoursesHandler,
  postV1CoursesHandler,
  getV1CoursesCourseIdAliasesHandler,
  postV1CoursesCourseIdAliasesHandler,
  deleteV1CoursesCourseIdAliasesAliasHandler,
  getV1CoursesCourseIdAnnouncementsHandler,
  postV1CoursesCourseIdAnnouncementsHandler,
  getV1CoursesCourseIdAnnouncementsIdHandler,
  deleteV1CoursesCourseIdAnnouncementsIdHandler,
  patchV1CoursesCourseIdAnnouncementsIdHandler,
  postV1CoursesCourseIdAnnouncementsIdModifyAssigneesHandler,
  getV1CoursesCourseIdCourseWorkHandler,
  postV1CoursesCourseIdCourseWorkHandler,
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsHandler,
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler,
  patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler,
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachmentsHandler,
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaimHandler,
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturnHandler,
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnInHandler,
  getV1CoursesCourseIdCourseWorkIdHandler,
  deleteV1CoursesCourseIdCourseWorkIdHandler,
  patchV1CoursesCourseIdCourseWorkIdHandler,
  postV1CoursesCourseIdCourseWorkIdModifyAssigneesHandler,
  getV1CoursesCourseIdCourseWorkMaterialsHandler,
  postV1CoursesCourseIdCourseWorkMaterialsHandler,
  getV1CoursesCourseIdCourseWorkMaterialsIdHandler,
  deleteV1CoursesCourseIdCourseWorkMaterialsIdHandler,
  patchV1CoursesCourseIdCourseWorkMaterialsIdHandler,
  getV1CoursesCourseIdStudentsHandler,
  postV1CoursesCourseIdStudentsHandler,
  getV1CoursesCourseIdStudentsUserIdHandler,
  deleteV1CoursesCourseIdStudentsUserIdHandler,
  getV1CoursesCourseIdTeachersHandler,
  postV1CoursesCourseIdTeachersHandler,
  getV1CoursesCourseIdTeachersUserIdHandler,
  deleteV1CoursesCourseIdTeachersUserIdHandler,
  getV1CoursesCourseIdTopicsHandler,
  postV1CoursesCourseIdTopicsHandler,
  getV1CoursesCourseIdTopicsIdHandler,
  deleteV1CoursesCourseIdTopicsIdHandler,
  patchV1CoursesCourseIdTopicsIdHandler,
  getV1CoursesIdHandler,
  putV1CoursesIdHandler,
  deleteV1CoursesIdHandler,
  patchV1CoursesIdHandler,
  getV1InvitationsHandler,
  postV1InvitationsHandler,
  getV1InvitationsIdHandler,
  deleteV1InvitationsIdHandler,
  postV1InvitationsIdAcceptHandler,
  postV1RegistrationsHandler,
  deleteV1RegistrationsRegistrationIdHandler,
  getV1UserProfilesStudentIdGuardianInvitationsHandler,
  postV1UserProfilesStudentIdGuardianInvitationsHandler,
  getV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler,
  patchV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler,
  getV1UserProfilesStudentIdGuardiansHandler,
  getV1UserProfilesStudentIdGuardiansGuardianIdHandler,
  deleteV1UserProfilesStudentIdGuardiansGuardianIdHandler,
  getV1UserProfilesUserIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/courses',
    getV1CoursesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses',
    postV1CoursesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/aliases',
    getV1CoursesCourseIdAliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/aliases',
    postV1CoursesCourseIdAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/aliases/:alias',
    deleteV1CoursesCourseIdAliasesAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/announcements',
    getV1CoursesCourseIdAnnouncementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/announcements',
    postV1CoursesCourseIdAnnouncementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/announcements/:id',
    getV1CoursesCourseIdAnnouncementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/announcements/:id',
    deleteV1CoursesCourseIdAnnouncementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/courses/:courseId/announcements/:id',
    patchV1CoursesCourseIdAnnouncementsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/announcements/:id:modifyAssignees',
    postV1CoursesCourseIdAnnouncementsIdModifyAssigneesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/courses/:courseId/courseWork',
    getV1CoursesCourseIdCourseWorkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/courseWork',
    postV1CoursesCourseIdCourseWorkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions',
    getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id',
    getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id',
    patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id:modifyAttachments',
    postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachmentsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id:reclaim',
    postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaimHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id:return',
    postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturnHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/courses/:courseId/courseWork/:courseWorkId/studentSubmissions/:id:turnIn',
    postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnInHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/courses/:courseId/courseWork/:id',
    getV1CoursesCourseIdCourseWorkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/courseWork/:id',
    deleteV1CoursesCourseIdCourseWorkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/courses/:courseId/courseWork/:id',
    patchV1CoursesCourseIdCourseWorkIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/courseWork/:id:modifyAssignees',
    postV1CoursesCourseIdCourseWorkIdModifyAssigneesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/courses/:courseId/courseWorkMaterials',
    getV1CoursesCourseIdCourseWorkMaterialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/courseWorkMaterials',
    postV1CoursesCourseIdCourseWorkMaterialsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/courseWorkMaterials/:id',
    getV1CoursesCourseIdCourseWorkMaterialsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/courseWorkMaterials/:id',
    deleteV1CoursesCourseIdCourseWorkMaterialsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/courses/:courseId/courseWorkMaterials/:id',
    patchV1CoursesCourseIdCourseWorkMaterialsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/students',
    getV1CoursesCourseIdStudentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/students',
    postV1CoursesCourseIdStudentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/students/:userId',
    getV1CoursesCourseIdStudentsUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/students/:userId',
    deleteV1CoursesCourseIdStudentsUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/teachers',
    getV1CoursesCourseIdTeachersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/teachers',
    postV1CoursesCourseIdTeachersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/teachers/:userId',
    getV1CoursesCourseIdTeachersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/teachers/:userId',
    deleteV1CoursesCourseIdTeachersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/topics',
    getV1CoursesCourseIdTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/courses/:courseId/topics',
    postV1CoursesCourseIdTopicsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:courseId/topics/:id',
    getV1CoursesCourseIdTopicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:courseId/topics/:id',
    deleteV1CoursesCourseIdTopicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/courses/:courseId/topics/:id',
    patchV1CoursesCourseIdTopicsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/courses/:id',
    getV1CoursesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/courses/:id',
    putV1CoursesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/courses/:id',
    deleteV1CoursesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/courses/:id',
    patchV1CoursesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/invitations',
    getV1InvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invitations',
    postV1InvitationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/invitations/:id',
    getV1InvitationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/invitations/:id',
    deleteV1InvitationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invitations/:id:accept',
    postV1InvitationsIdAcceptHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registrations',
    postV1RegistrationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/registrations/:registrationId',
    deleteV1RegistrationsRegistrationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userProfiles/:studentId/guardianInvitations',
    getV1UserProfilesStudentIdGuardianInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/userProfiles/:studentId/guardianInvitations',
    postV1UserProfilesStudentIdGuardianInvitationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userProfiles/:studentId/guardianInvitations/:invitationId',
    getV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/userProfiles/:studentId/guardianInvitations/:invitationId',
    patchV1UserProfilesStudentIdGuardianInvitationsInvitationIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/userProfiles/:studentId/guardians',
    getV1UserProfilesStudentIdGuardiansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userProfiles/:studentId/guardians/:guardianId',
    getV1UserProfilesStudentIdGuardiansGuardianIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/userProfiles/:studentId/guardians/:guardianId',
    deleteV1UserProfilesStudentIdGuardiansGuardianIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userProfiles/:userId',
    getV1UserProfilesUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
