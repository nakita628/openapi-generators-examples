export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/classroom.announcements':
          'View and manage announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.announcements.readonly':
          'View announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courses':
          'See, edit, create, and permanently delete your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.courses.readonly':
          'View your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.coursework.me':
          'See, create and edit coursework items including assignments, questions, and grades',
        'https://www.googleapis.com/auth/classroom.coursework.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.coursework.students':
          'Manage course work and grades for students in the Google Classroom classes you teach and view the course work and grades for classes you administer',
        'https://www.googleapis.com/auth/classroom.coursework.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials':
          'See, edit, and create classwork materials in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly':
          'See all classwork materials for your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly':
          'View your Google Classroom guardians',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students':
          'View and manage guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly':
          'View guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.profile.emails':
          'View the email addresses of people in your classes',
        'https://www.googleapis.com/auth/classroom.profile.photos':
          'View the profile photos of people in your classes',
        'https://www.googleapis.com/auth/classroom.push-notifications':
          'Receive notifications about your Google Classroom data',
        'https://www.googleapis.com/auth/classroom.rosters':
          'Manage your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.rosters.readonly':
          'View your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.student-submissions.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.topics':
          'See, create, and edit topics in Google Classroom',
        'https://www.googleapis.com/auth/classroom.topics.readonly':
          'View topics in Google Classroom',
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
        'https://www.googleapis.com/auth/classroom.announcements':
          'View and manage announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.announcements.readonly':
          'View announcements in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courses':
          'See, edit, create, and permanently delete your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.courses.readonly':
          'View your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.coursework.me':
          'See, create and edit coursework items including assignments, questions, and grades',
        'https://www.googleapis.com/auth/classroom.coursework.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.coursework.students':
          'Manage course work and grades for students in the Google Classroom classes you teach and view the course work and grades for classes you administer',
        'https://www.googleapis.com/auth/classroom.coursework.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials':
          'See, edit, and create classwork materials in Google Classroom',
        'https://www.googleapis.com/auth/classroom.courseworkmaterials.readonly':
          'See all classwork materials for your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.me.readonly':
          'View your Google Classroom guardians',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students':
          'View and manage guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.guardianlinks.students.readonly':
          'View guardians for students in your Google Classroom classes',
        'https://www.googleapis.com/auth/classroom.profile.emails':
          'View the email addresses of people in your classes',
        'https://www.googleapis.com/auth/classroom.profile.photos':
          'View the profile photos of people in your classes',
        'https://www.googleapis.com/auth/classroom.push-notifications':
          'Receive notifications about your Google Classroom data',
        'https://www.googleapis.com/auth/classroom.rosters':
          'Manage your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.rosters.readonly':
          'View your Google Classroom class rosters',
        'https://www.googleapis.com/auth/classroom.student-submissions.me.readonly':
          'View your course work and grades in Google Classroom',
        'https://www.googleapis.com/auth/classroom.student-submissions.students.readonly':
          'View course work and grades for students in the Google Classroom classes you teach or administer',
        'https://www.googleapis.com/auth/classroom.topics':
          'See, create, and edit topics in Google Classroom',
        'https://www.googleapis.com/auth/classroom.topics.readonly':
          'View topics in Google Classroom',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
