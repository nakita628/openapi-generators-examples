import { Elysia, t } from 'elysia'
import { ActionRequestenvironmentinfoModel } from './model'

export const actionRequestenvironmentinfo = new Elysia()
  .get('/#Action=RequestEnvironmentInfo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRequestenvironmentinfoModel.GET_RequestEnvironmentInfoQuery,
    headers: ActionRequestenvironmentinfoModel.GET_RequestEnvironmentInfoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Initiates a request to compile the specified type of information of the deployed environment.</p> <p> Setting the <code>InfoType</code> to <code>tail</code> compiles the last lines from the application server log files of every Amazon EC2 instance in your environment. </p> <p> Setting the <code>InfoType</code> to <code>bundle</code> compresses the application server log files for every Amazon EC2 instance into a <code>.zip</code> file. Legacy and .NET containers do not support bundle logs. </p> <p> Use <a>RetrieveEnvironmentInfo</a> to obtain the set of logs. </p> <p>Related Topics</p> <ul> <li> <p> <a>RetrieveEnvironmentInfo</a> </p> </li> </ul>',
      operationId: 'GET_RequestEnvironmentInfo',
    },
  })
  .post('/#Action=RequestEnvironmentInfo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRequestenvironmentinfoModel.POST_RequestEnvironmentInfoQuery,
    headers: ActionRequestenvironmentinfoModel.POST_RequestEnvironmentInfoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Initiates a request to compile the specified type of information of the deployed environment.</p> <p> Setting the <code>InfoType</code> to <code>tail</code> compiles the last lines from the application server log files of every Amazon EC2 instance in your environment. </p> <p> Setting the <code>InfoType</code> to <code>bundle</code> compresses the application server log files for every Amazon EC2 instance into a <code>.zip</code> file. Legacy and .NET containers do not support bundle logs. </p> <p> Use <a>RetrieveEnvironmentInfo</a> to obtain the set of logs. </p> <p>Related Topics</p> <ul> <li> <p> <a>RetrieveEnvironmentInfo</a> </p> </li> </ul>',
      operationId: 'POST_RequestEnvironmentInfo',
    },
  })
