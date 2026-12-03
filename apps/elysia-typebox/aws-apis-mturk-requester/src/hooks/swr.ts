import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DeleteHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
  ] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetAssignmentKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListHITsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117SendBonusKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType'] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorker<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117CreateHIT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117CreateHITType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117DeleteHIT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117DeleteHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetAssignmentKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117GetAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117GetAssignmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURL<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117GetHIT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117GetHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScore<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117GetQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListHITs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117RejectAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117SendBonusKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117SendBonus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117SendBonusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType',
    'POST',
  ] as const
}

export function usePostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
