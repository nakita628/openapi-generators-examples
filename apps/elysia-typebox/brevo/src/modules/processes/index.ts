import { Elysia } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { ProcessesModel } from './model'

export const processes = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/processes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProcessesModel.getProcessesQuery,
    response: {
      200: ProcessesModel.getProcessesResponse200,
      400: ProcessesModel.getProcessesResponse400,
    },
    detail: {
      tags: ['Process'],
      summary: 'Get background processes',
      description:
        'Retrieves a list of background processes from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Monitor background process activity and status\n- Track long-running operations and tasks\n- Find process IDs for detailed status checking\n- Review process history and performance\n- Identify failed or stuck processes for troubleshooting\n\n**Key information returned:**\n- Process details (ID, name, status)\n- Export download URLs for completed export processes\n- Import details with CSV report URLs for completed import processes\n- Total count of processes for pagination\n\n**Important considerations:**\n- Background processes handle long-running operations like imports and exports\n- Process status indicates current state (queued, processing, completed)\n- Export processes provide download URLs when completed\n- Import processes provide CSV report URLs with details about problematic records\n- Use pagination for accounts with many historical processes\n- Sort options available for creation order (ascending or descending)\n- Default limit is 10 results per page, maximum is 50\n',
      operationId: 'getProcesses',
    },
  })
  .get('/processes/:processId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProcessesModel.getProcessParams,
    response: {
      200: ProcessesModel.getProcessResponse200,
      400: ProcessesModel.getProcessResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Process'],
      summary: 'Get process details',
      description:
        'Retrieves detailed information about a specific background process.\n\n**Use this to:**\n- Get detailed status of a specific process\n- Monitor process progress and completion\n- Download results from completed export processes\n- Check error details for failed processes\n- Track process execution times\n\n**Key information returned:**\n- Complete process details (ID, name, status)\n- Download URLs for completed export processes\n- Import details with CSV report URLs for completed import processes\n\n**Important considerations:**\n- Process ID must exist in your account and not be deleted\n- Completed export processes include download URLs\n- Completed import processes include CSV report URLs with details about problematic records\n- Different process types return different result structures\n',
      operationId: 'getProcess',
    },
  })
