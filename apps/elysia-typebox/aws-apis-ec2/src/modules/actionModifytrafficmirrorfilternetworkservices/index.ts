import { Elysia, t } from 'elysia'
import { ActionModifytrafficmirrorfilternetworkservicesModel } from './model'

export const actionModifytrafficmirrorfilternetworkservices = new Elysia()
  .get('/#Action=ModifyTrafficMirrorFilterNetworkServices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifytrafficmirrorfilternetworkservicesModel.GET_ModifyTrafficMirrorFilterNetworkServicesQuery,
    headers:
      ActionModifytrafficmirrorfilternetworkservicesModel.GET_ModifyTrafficMirrorFilterNetworkServicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Allows or restricts mirroring network services.</p> <p> By default, Amazon DNS network services are not eligible for Traffic Mirror. Use <code>AddNetworkServices</code> to add network services to a Traffic Mirror filter. When a network service is added to the Traffic Mirror filter, all traffic related to that network service will be mirrored. When you no longer want to mirror network services, use <code>RemoveNetworkServices</code> to remove the network services from the Traffic Mirror filter. </p>',
      operationId: 'GET_ModifyTrafficMirrorFilterNetworkServices',
    },
  })
  .post('/#Action=ModifyTrafficMirrorFilterNetworkServices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifytrafficmirrorfilternetworkservicesModel.POST_ModifyTrafficMirrorFilterNetworkServicesQuery,
    headers:
      ActionModifytrafficmirrorfilternetworkservicesModel.POST_ModifyTrafficMirrorFilterNetworkServicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Allows or restricts mirroring network services.</p> <p> By default, Amazon DNS network services are not eligible for Traffic Mirror. Use <code>AddNetworkServices</code> to add network services to a Traffic Mirror filter. When a network service is added to the Traffic Mirror filter, all traffic related to that network service will be mirrored. When you no longer want to mirror network services, use <code>RemoveNetworkServices</code> to remove the network services from the Traffic Mirror filter. </p>',
      operationId: 'POST_ModifyTrafficMirrorFilterNetworkServices',
    },
  })
